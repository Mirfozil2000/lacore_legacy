<?php

namespace App\Http\Controllers\Dealer;

use App\Facades\YearMonth;
use App\Models\Base\Item;
use App\Models\Wallet;
use App\Models\WalletHistories;
use App\Models\Warehouses\Warehouse;
use App\Models\Warehouses\WarehouseDeletedItem;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\Dealers\DealerWarehouseItem;
use Illuminate\Support\Facades\DB;
use Yajra\DataTables\Facades\DataTables;

class WarehouseController extends Controller
{
    /*
     * Страница склада с товарами дилера
     */
    public function show()
    {
        $warehouses = \Auth::user()->warehouses->warehouse;
        $items_money = DealerWarehouseItem::join('items',
            'items.id', '=', 'dealers_warehouses_items.items_id')
            ->where('dealers_warehouses_items.warehouses_id', $warehouses->id)
            ->sum(DB::raw('dealers_warehouses_items.quantity * items.price'));

        return view('dealers.items', [
            'page_title' => 'Панель управления',
            'page_name' => 'Все товары склада '.$warehouses->name,
            'items_money' => $items_money,
            'warehouses' => $warehouses,
        ]);
    }

    /*
     * Страница кошелька дилера
     */
    public function show_wallet()
    {
        return view('dealers.wallets', [
            'page_title' => 'Панель управления',
            'page_name' => 'Кошелек дилера '.\Auth::user()->full_name,
        ]);
    }

    /*
     * История транзакций кошелька дилера
     */
    public function wallet_histories()
    {
        $wallet = Wallet::where('users_id', \Auth::user()->id)->first();
        $query = WalletHistories::join('wallets_operations',
            'wallets_operations.id', '=', 'users_wallets_histories.operation_type')
            ->where('users_wallets_histories.users_wallets_id', $wallet->id)
            ->select(['users_wallets_histories.*', 'wallets_operations.name']);
        return Datatables::of($query)
            ->addColumn('money', function ($wallet)
            {
                return number_format($wallet->money, 0);
            })
            ->make(true);
    }

    /*
     * AJAX DataTables показываем товары на складе
     */
    public function list_items($command = null)
    {
        $items = [];
        if($command == null)
            $items = Item::join('dealers_warehouses_items',
                'dealers_warehouses_items.items_id', '=', 'items.id')
                ->where('dealers_warehouses_items.warehouses_id', \Auth::user()->warehouses->warehouse->id)
                ->select();
        else
            $items = Item::join('main_warehouses_items',
                'main_warehouses_items.items_id', '=', 'items.id')
                ->where('items.price', '>', 0)
                ->select();

        if($command == null)
            return Datatables::of($items)
                ->addColumn('action', function ($item) {
                    return '<span class="btn btn-sm btn-danger delete-items" data-mode="'.$item->warehouses_id.'" data-items-id="'.$item->items_id.'" style="cursor: pointer">
                                <i class="fa fa-trash-o"></i> Списать
                            </span>';
                })
                ->make(true);
        return Datatables::of($items)->make(true);
    }

    /*
     * Удаляем товары со склада
     */
    public function remove_items(Request $request)
    {
        $items_id = $request->input('items_id', null);
        $count    = $request->input('count', null);
        $warehouses = \Auth::user()->warehouses->warehouse;

        if($warehouses != null && $count > 0)
        {
            if(DealerWarehouseItem::where('items_id', $items_id)->where('warehouses_id', $warehouses->id)->count() == 1)
            {
                $element = DealerWarehouseItem::where('items_id', $items_id)->where('warehouses_id', $warehouses->id)->first();
                if($element->quantity <= $count)
                    $element->delete();
                else
                {
                    $element->quantity -= $count;
                    $element->save();
                }
                WarehouseDeletedItem::create([
                    'warehouses_id' => $warehouses->id,
                    'items_id' => $items_id,
                    'quantity' => $count,
                    'year_month' => YearMonth::now(),
                ]);
                return 'success';
            }
        }
        return 'error';
    }
}
