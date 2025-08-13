<?php

namespace App\Http\Controllers\Dealer;

use App\Facades\YearMonth;
use App\Models\Warehouses\MainWarehouse;
use App\Models\Base\Item;
use App\Models\Warehouses\Warehouse;
use App\Models\Warehouses\WarehouseOrder;
use App\Models\Warehouses\WarehouseOrderItem;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Yajra\DataTables\Facades\DataTables;

class TransactionController extends Controller
{
    /*
     * Форма для создания транзакции с основного склада дилеру
     * HTML
     */
    public function show_add_form()
    {
        return view('dealers.add_transaction', [
            'page_title' => 'Панель управления',
            'page_name' => 'Создание заказа на товары',
        ]);
    }

    /*
     * Просмотр и редактирование транзакции
     * HTML
     */
    public function show_edit_form($id = null)
    {
        $warehouses_id = \Auth::user()->warehouses->warehouse->id;
        $transaction = WarehouseOrder::find($id);
        if($transaction == null || $transaction->warehouses_id != $warehouses_id)
            return abort(404);

        $transaction_money = WarehouseOrderItem::where('warehouses_orders_id', $id)
            ->sum(\DB::raw('quantity * price'));
        $transaction_points = WarehouseOrderItem::join('items',
            'items.id', '=', 'warehouses_orders_items.items_id')
            ->where('warehouses_orders_items.warehouses_orders_id', $id)
            ->sum(\DB::raw('warehouses_orders_items.quantity * items.points'));

        return view('dealers.detail_transaction', [
            'page_title' => 'Панель управления',
            'page_name' => 'Просмотр заказа #'.$transaction->id,
            'transaction' => $transaction,
            'transaction_money' => $transaction_money,
            'transaction_points' => $transaction_points,
        ]);
    }

    /*
     * Просмотр все транзакций дилера
     * HTML
     */
    public function show_all()
    {
        $warehouses_id = Auth::user()->warehouses->warehouse->id;
        $transaction_now = WarehouseOrder::where('year_month', YearMonth::now())
            ->where('warehouses_id', $warehouses_id)
            ->count();
        $transaction_previous = WarehouseOrder::where('year_month', YearMonth::previous())
            ->where('warehouses_id', $warehouses_id)
            ->count();

        $transactions = [];
        $transactions_items = [];
        foreach (YearMonth::dates_range(8, 0, 1) as $year_month)
        {
            $transactions[] = [
                'count' => WarehouseOrder::where('year_month', $year_month)
                    ->where('warehouses_id', $warehouses_id)
                    ->count(),
                'year_month' => $year_month,
            ];

            $transactions_items[] = [
                'count' => WarehouseOrder::where('year_month', $year_month)
                    ->where('warehouses_id', $warehouses_id)
                    ->sum('quantity'),
                'year_month' => $year_month,
            ];
        }

        return view('dealers.transactions', [
            'page_title' => 'Панель управления',
            'page_name' => 'Все транзакции дилера '.Auth::user()->full_name,
            'transaction_now' => $transaction_now,
            'transaction_previous' => $transaction_previous,
            'transactions' => $transactions,
            'transactions_items' => $transactions_items,
        ]);
    }

    /*
     * Удаление транзакции из системы
     * AJAX GET
     */
    public function delete_transaction($id = null)
    {
        $transaction = WarehouseOrder::find($id);
        if($transaction == null || $transaction->users_dealers_id != Auth::user()->id
            || $transaction->warehouses_id != Auth::user()->warehouses->warehouse->id)
        {
            if(Auth::user()->roles_id != 4 && Auth::user()->roles_id != 1)
                return abort(404);
        }

        if(Auth::user()->warehouses == null && Auth::user()->roles_id != 1)
            return abort(404);

        if($transaction->warehouses_orders_status_id == 1)
            return abort(404);

        foreach ($transaction->items as $item)
            $item->delete();
        $transaction->delete();
        return 'success';
    }

    /*
     * Загрузка транзакции в базу данных
     * POST
     */
    public function add(Request $request)
    {
        $items = json_decode($request->input('items', '[]')); $result = new \stdClass();
        if(count($items) == 0)
            $result->{'state'} = 'error-no-count';

        $load_in_db = []; $item_info = []; $quantity = 0;
        foreach ($items as $item_data)
        {
            $item = Item::find($item_data->id);
            if($item == null || (!is_numeric($item_data->count) || (int)$item_data->count <= 0))
            {
                $result->{'state'} = 'no-items-data';
                echo json_encode($result); exit();
            }
            $item_info[] = [
                'name' => $item->name,
                'code' => $item->code,
                'quantity' => (int)$item_data->count,
                'price' => $item->price,
            ];
            $load_in_db[] = [
                'item_id' => $item->id,
                'count'   => (int)$item_data->count,
                'price' => $item->price,
            ];
            $quantity += (int)$item_data->count;

            if(MainWarehouse::where('items_id', $item->id)->count() == 0
                || MainWarehouse::where('items_id', $item->id)->first()->quantity < $item_data->count)
            {
                $result->{'item'} = $item->name;
                $result->{'your_count'} = $item_data->count;
                $result->{'main_warehouses_count'} = (MainWarehouse::where('items_id', $item->id)->first() != null) ?
                    MainWarehouse::where('items_id', $item->id)->first()->quantity : 0;
                $result->{'state'} = 'no-items-in-main-warehouses';
                echo json_encode($result); exit();
            }
        }
        $user = \Auth::user();
        if($user->warehouses == null)
        {
            $result->{'state'} = 'no-warehouses';
            echo json_encode($result); exit();
        }
        $wh_id = $user->warehouses->warehouse->id;

        $order = WarehouseOrder::create([
            'main_warehouses_id' => Warehouse::where('main_warehouses', true)->first()->id,
            'warehouses_id' => $wh_id,
            'users_dealers_id' => \Auth::user()->id,
            'quantity' => $quantity,
            'warehouses_orders_status_id' => 2,
            'year_month' => YearMonth::now(),
            'custom_moved' => false,
        ]);
        $order = $order->fresh();

        foreach ($load_in_db as $item_data)
        {
            WarehouseOrderItem::create([
                'warehouses_orders_id' => $order->id,
                'items_id' => $item_data['item_id'],
                'quantity' => $item_data['count'],
                'price' => $item_data['price'],
                'custom_moved' => false,
            ]);
        }
        $result->{'state'} = 'success';
        $result->{'items'} = $item_info;
        echo json_encode($result);
        exit();
    }

    /*
     * Активные транзакции дилера
     * API JSON
     */
    public function active_transactions()
    {
        $transactions = WarehouseOrder::join('warehouses',
            'warehouses_orders.warehouses_id', '=', 'warehouses.id')
            ->where('warehouses_orders.warehouses_id', \Auth::user()->warehouses->warehouse->id)
            ->where('warehouses_orders.warehouses_orders_status_id', 2)
            ->select(['warehouses.name', 'warehouses_orders.*']);

        return Datatables::of($transactions)
            ->addColumn('action', function ($transaction)
            {
                return '<a href="'.route('dealer_transaction_edit_page', ['id' => $transaction->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-eye"></i> Подробнее</a>';
            })
            ->addColumn('details_url', function($transaction) {
                return route('dealer_api_transactions_detail', $transaction->id);
            })
            ->addColumn('sum', function ($transaction)
            {
                if(!$transaction->custom_moved)
                    return number_format(WarehouseOrderItem::where('warehouses_orders_id', $transaction->id)
                        ->sum(\DB::raw('price * quantity')), 0);
                else
                    return '*'.number_format(WarehouseOrderItem::where('warehouses_orders_id', $transaction->id)
                            ->sum(\DB::raw('price * quantity')), 0);
            })
            ->addColumn('warehouses_orders_status_id', function ($transaction)
            {
                return $transaction->status->name;
            })
            ->addColumn('created_at', function ($transaction)
            {
                return mb_substr($transaction->created_at, 0, 10);
            })
            ->make(true);
    }

    /*
     * Все транзакции дилера
     * API JSON
     */
    public function all_transactions()
    {
        $transactions = WarehouseOrder::join('warehouses',
            'warehouses_orders.warehouses_id', '=', 'warehouses.id')
            ->where('warehouses_orders.warehouses_id', \Auth::user()->warehouses->warehouse->id)
            ->select(['warehouses.name', 'warehouses_orders.*']);

        return Datatables::of($transactions)
            ->addColumn('action', function ($transaction)
            {
                return '<a href="'.route('dealer_transaction_edit_page', ['id' => $transaction->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-eye"></i> Подробнее</a>';
            })
            ->addColumn('details_url', function($transaction) {
                return route('dealer_api_transactions_detail', $transaction->id);
            })
            ->addColumn('sum', function ($transaction)
            {
                if(!$transaction->custom_moved)
                    return number_format(WarehouseOrderItem::where('warehouses_orders_id', $transaction->id)
                        ->sum(\DB::raw('price * quantity')), 0);
                else
                    return '*'.number_format(WarehouseOrderItem::where('warehouses_orders_id', $transaction->id)
                            ->sum(\DB::raw('price * quantity')), 0);
            })
            ->addColumn('warehouses_orders_status_id', function ($transaction)
            {
                return $transaction->status->name;
            })
            ->addColumn('created_at', function ($transaction)
            {
                return mb_substr($transaction->created_at, 0, 10);
            })
            ->make(true);
    }

    /*
     * Детализация транзации
     * API JSON
     */
    public function detail_transaction($id = null)
    {
        $transaction = WarehouseOrderItem::join('items',
            'items.id', '=', 'warehouses_orders_items.items_id')
            ->where('warehouses_orders_items.warehouses_orders_id', $id)
            ->select(['items.name', 'items.code', 'warehouses_orders_items.*']);

        return Datatables::of($transaction)->make(true);
    }
}
