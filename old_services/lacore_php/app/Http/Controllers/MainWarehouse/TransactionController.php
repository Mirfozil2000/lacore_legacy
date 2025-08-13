<?php

namespace App\Http\Controllers\MainWarehouse;

use App\Facades\YearMonth;
use App\Models\UserDealer;
use App\Models\Warehouses\MainWarehouse;
use App\Models\Base\Item;
use App\Models\Dealers\DealerWarehouseItem;
use App\Models\Warehouses\Warehouse;
use App\Models\Warehouses\WarehouseOrder;
use App\Models\Warehouses\WarehouseOrderItem;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Yajra\DataTables\Facades\DataTables;

class TransactionController extends Controller
{
    /*
     * Show all transactions
     * HTML page
     */
    public function show_all()
    {
        $transaction_now = WarehouseOrder::where('year_month', YearMonth::now())->count();
        $transaction_previous = WarehouseOrder::where('year_month', YearMonth::previous())->count();

        $transactions = [];
        $transactions_items = [];
        foreach (YearMonth::dates_range(8, 0, 1) as $year_month)
        {
            $transactions[] = [
                'count' => WarehouseOrder::where('year_month', $year_month)->count(),
                'year_month' => $year_month,
            ];

            $transactions_items[] = [
                'count' => WarehouseOrder::where('year_month', $year_month)->sum('quantity'),
                'year_month' => $year_month,
            ];
        }

        return view('main_dealer.transactions', [
            'page_title' => 'Панель управления',
            'page_name' => 'Главная страница',
            'transaction_now' => $transaction_now,
            'transaction_previous' => $transaction_previous,
            'transactions' => $transactions,
            'transactions_items' => $transactions_items,
        ]);
    }

    /*
     * Show single transaction by id
     * HTML page
     */
    public function show_single($id = null)
    {
        $transaction = WarehouseOrder::with('items')->find($id);
        if($transaction == null)
            return abort(404);

        $transaction_money = WarehouseOrderItem::where('warehouses_orders_id', $id)
            ->sum(\DB::raw('quantity * price'));
        $transaction_points = WarehouseOrderItem::join('items',
            'items.id', '=', 'warehouses_orders_items.items_id')
            ->where('warehouses_orders_items.warehouses_orders_id', $id)
            ->sum(DB::raw('items.points * warehouses_orders_items.quantity'));

        return view('main_dealer.detail_transaction', [
            'page_title' => 'Панель управления',
            'page_name' => 'Просмотр заказа #'.$transaction->id,
            'transaction' => $transaction,
            'transaction_money' => $transaction_money,
            'transaction_points' => $transaction_points,
        ]);
    }

    /*
     * Create transaction (movement items)
     * HTML form
     */
    public function show_create_form()
    {
        return view('main_dealer.add_transaction', [
            'page_title' => 'Панель управления',
            'page_name' => 'Создание заказа на товары',
            'warehouses' => Warehouse::orderBy('name')->get(),
        ]);
    }

    /*
     * Show active transactions
     * HTML page
     */
    public function show_active()
    {
        $transaction_now = WarehouseOrder::where('year_month', YearMonth::now())->count();
        $transaction_previous = WarehouseOrder::where('year_month', YearMonth::previous())->count();

        $transactions = [];
        $transactions_items = [];
        foreach (YearMonth::dates_range(8, 0, 1) as $year_month)
        {
            $transactions[] = [
                'count' => WarehouseOrder::where('year_month', $year_month)->count(),
                'year_month' => $year_month,
            ];

            $transactions_items[] = [
                'count' => WarehouseOrder::where('year_month', $year_month)->sum('quantity'),
                'year_month' => $year_month,
            ];
        }

        return view('main_dealer.active_transaction', [
            'page_title' => 'Панель управления',
            'page_name' => 'Главная страница',
            'transaction_now' => $transaction_now,
            'transaction_previous' => $transaction_previous,
            'transactions' => $transactions,
            'transactions_items' => $transactions_items,
        ]);
    }

    /*
     * Подтверждение транзакции (она создана, но товары не добавлены)
     * POST метод
     */
    public function confirm_transaction(Request $request)
    {
        $result = new \stdClass();
        $transaction_id = $request->input('transaction_id', null);
        $warehouses_id  = $request->input('warehouses_id', null);

        $transaction = WarehouseOrder::find($transaction_id);
        $warehouses  = Warehouse::find($warehouses_id);
        $items_transaction = json_decode($request->input('items', []));

        if(count($items_transaction) == 0)
        {
            $result->{'state'} = 'error-data';
            echo json_encode($result); exit();
        }

        /*
         * Правильно ли указана транзакция и склад
         */
        if($transaction == null || $warehouses == null || $transaction->warehouses_id != $warehouses->id)
        {
            $result->{'state'} = 'error-data';
            echo json_encode($result); exit();
        }

        /*
         * Достаточно ли товаров на складе
         */
        foreach ($items_transaction as $item)
        {
            $main_warehouses_item = MainWarehouse::where('items_id', $item->id)->first();
            if($main_warehouses_item == null || $main_warehouses_item->quantity < $item->count)
            {
                $item_db = Item::find($item->id);
                $result->{'state'} = 'no-items-in-main-warehouses';
                $result->{'item_name'}      = $item_db->name;
                $result->{'need_quantity'}  = $item->count;
                $result->{'now_quantity'}   = ($main_warehouses_item == null) ? 0 : $main_warehouses_item->quantity;
                echo json_encode($result); exit();
            }
        }

        /*
         * Если все хорошо, то добавляем товар на склад и списываем с основного
         */
        $item_info = [];
        foreach ($transaction->items as $item)
        {
            $find_in_new_data = false; $change_quantity = false;
            $new_quantity = $item->quantity;
            foreach ($items_transaction as $new_data_item)
            {
                if($item->items_id == $new_data_item->id)
                {
                    $find_in_new_data = true;
                    if($item->quantity != $new_data_item->count)
                    {
                        $change_quantity = true;
                        $new_quantity = $new_data_item->count;
                    }
                }
            }

            if(!$find_in_new_data)
            {
                $item->delete();
                continue;
            }
            elseif($find_in_new_data && $change_quantity)
            {
                $item->quantity = $new_quantity;
                $item->save();
            }

            $main_warehouses_item = MainWarehouse::where('items_id', $item->items_id)->first();
            $main_warehouses_item->quantity -= $new_quantity;
            if($main_warehouses_item->quantity == 0)
                $main_warehouses_item->delete();
            elseif($main_warehouses_item->quantity < 0)
            {
                $result->{'state'} = 'error';
                echo json_encode($result); exit();
            }
            else
                $main_warehouses_item->save();

            $dealer_items = DealerWarehouseItem::where('items_id', $item->items_id)
                ->where('warehouses_id', $warehouses->id)->first();
            if($dealer_items == null)
                DealerWarehouseItem::create([
                    'items_id' => $item->items_id,
                    'warehouses_id' => $warehouses->id,
                    'quantity' => $new_quantity,
                ]);
            else
            {
                $dealer_items->quantity += $new_quantity;
                $dealer_items->save();
            }
            $item_db = Item::find($item->items_id);
            $item_info[] = [
                'name' => $item_db->name,
                'code' => $item_db->code,
                'quantity' => (int)$new_quantity,
                'price' => $item->price,
                'points' => $item_db->points,
            ];
        }

        $transaction->warehouses_orders_status_id = 1;
        $transaction->save();

        $result->{'state'} = 'success';
        $result->{'items'} = $item_info;
        echo json_encode($result);
        exit();
    }

    /*
     * Create Transaction (movement items)
     * POST method
     */
    public function create(Request $request)
    {
        $items = json_decode($request->input('items', '[]')); $result = new \stdClass();
        $warehouses_id = $request->input('warehouses_id', null);
        $user_dealer = UserDealer::where('warehouses_id', $warehouses_id)->first();
        if(count($items) == 0 || $warehouses_id == null || $user_dealer == null)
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
        if($user->warehouses == null || $user->roles_id != 4)
        {
            $result->{'state'} = 'no-warehouses';
            echo json_encode($result); exit();
        }

        $order = WarehouseOrder::create([
            'main_warehouses_id' => Warehouse::where('main_warehouses', true)->first()->id,
            'warehouses_id' => $warehouses_id,
            'users_dealers_id' => $user_dealer->users_id,
            'quantity' => $quantity,
            'warehouses_orders_status_id' => 1,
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

            $items_warehouses = DealerWarehouseItem::where('warehouses_id', $warehouses_id)
                ->where('items_id', $item_data['item_id'])
                ->first();
            if($items_warehouses == null)
                DealerWarehouseItem::create([
                    'warehouses_id' => $warehouses_id,
                    'items_id' => $item_data['item_id'],
                    'quantity' => $item_data['count']
                ]);
            else
            {
                $items_warehouses->quantity += $item_data['count'];
                $items_warehouses->save();
            }
            $main_warehouses_items = MainWarehouse::where('items_id', $item_data['item_id'])->first();
            $main_warehouses_items->quantity -= $item_data['count'];
            $main_warehouses_items->save();
        }
        $result->{'state'} = 'success';
        $result->{'items'} = $item_info;
        echo json_encode($result);
        exit();
    }

    /*
     * API
     */
    public function transactions_api($id = null)
    {
        $transactions = [];
        if($id == null)
            $transactions = WarehouseOrder::join('warehouses',
                'warehouses_orders.warehouses_id', '=', 'warehouses.id')
                ->select(['warehouses.name', 'warehouses_orders.*']);

        return Datatables::of($transactions)
            ->addColumn('action', function ($transaction)
            {
                return '<a href="'.route('main_warehouses_transaction_single_show_page', ['id' => $transaction->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-edit"></i></a>';
            })
            ->addColumn('details_url', function($transaction) {
                return route('main_warehouses_api_transaction_detail', $transaction->id);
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
     * Только аквтивные транзакции на основной склад
     * API DataTables
     */
    public function active_transaction()
    {
        $transactions = WarehouseOrder::join('warehouses',
            'warehouses_orders.warehouses_id', '=', 'warehouses.id')
            ->where('warehouses_orders.warehouses_orders_status_id', 2)
            ->select(['warehouses.name', 'warehouses_orders.*']);

        return Datatables::of($transactions)
            ->addColumn('action', function ($transaction)
            {
                return '<a href="'.route('main_warehouses_transaction_single_show_page', ['id' => $transaction->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-eye"></i> Подробнее</a>';
            })
            ->addColumn('details_url', function($transaction) {
                return route('main_warehouses_api_transaction_detail', $transaction->id);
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
     * Детализация транзакции
     * API DataTables
     */
    public function transactions_api_detail($transaction_id)
    {
        $transaction = WarehouseOrderItem::join('items',
            'items.id', '=', 'warehouses_orders_items.items_id')
            ->where('warehouses_orders_items.warehouses_orders_id', $transaction_id)
            ->select(['items.name', 'items.code', 'warehouses_orders_items.*']);

        return Datatables::of($transaction)->make(true);
    }
}
