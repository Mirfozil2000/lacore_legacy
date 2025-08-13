<?php

namespace App\Http\Controllers\MainWarehouse;

use App\Facades\YearMonth;
use App\Models\Base\Item;
use App\Models\Dealers\DealerWarehouseItem;
use App\Models\Warehouses\MainWarehouse;
use App\Models\Warehouses\Warehouse;
use App\Models\Warehouses\WarehouseDeletedItem;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Yajra\DataTables\Facades\DataTables;
use DB;

class WarehouseController extends Controller
{
    public function show_items($id = null)
    {
        $items_money = 0;
        if($id == null)
            $items_money = MainWarehouse::join('items',
                'items.id', '=', 'main_warehouses_items.items_id')
                ->sum(DB::raw('main_warehouses_items.quantity * items.price'));
        else
            $items_money = DealerWarehouseItem::join('items',
                'items.id', '=', 'dealers_warehouses_items.items_id')
                ->where('warehouses_id', $id)
                ->sum(DB::raw('dealers_warehouses_items.quantity * items.price'));
        $warehouses = Warehouse::find($id);

        return view('main_dealer.items', [
            'page_title' => 'Панель управления',
            'page_name' => ($id == null) ? 'Все товары основного склада' : 'Все товары склада '.$warehouses->name,
            'items_money' => $items_money,
            'warehouses' => $warehouses,
        ]);
    }

    /*
     * API List items
     */
    public function list_items($id = null)
    {
        $items = [];
        if($id == null)
            $items = Item::join('main_warehouses_items',
                'main_warehouses_items.items_id', '=', 'items.id')
                ->select();
        else
            $items = Item::join('dealers_warehouses_items',
                'dealers_warehouses_items.items_id', '=', 'items.id')
                ->where('dealers_warehouses_items.warehouses_id', $id)
                ->select();

        return Datatables::of($items)
            ->addColumn('action', function ($item) {
                return '<span class="btn btn-sm btn-danger delete-items" data-mode="'.$item->warehouses_id.'" data-items-id="'.$item->items_id.'" style="cursor: pointer">
                            <i class="fa fa-trash-o"></i> Списать
                        </span>';
            })
            ->make(true);
    }

    /*
     * AJax Remove items on warehouse
     */
    public function remove_items(Request $request)
    {
        $items_id = $request->input('items_id', null);
        $count    = $request->input('count', null);
        $warehouses = Warehouse::find($request->input('warehouses_id', null));

        if($warehouses != null && $count > 0)
        {
            if($warehouses->main_warehouses)
            {
                if(MainWarehouse::where('items_id', $items_id)->where('warehouses_id', $warehouses->id)->count() == 1)
                {
                    $element = MainWarehouse::where('items_id', $items_id)->where('warehouses_id', $warehouses->id)->first();
                    if($element->quantity <= $count)
                        $element->delete();
                    else
                    {
                        $element->quantity -= $count;
                        $element->save();
                    }
                    return 'success';
                }
            }
            else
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

        }
        return 'error';
    }
    /*
     * Ajax Add items in warehouse
     */
    public function add_items(Request $request)
    {
        $items = json_decode($request->input('items', '[]')); $result = new \stdClass();
        if(count($items) == 0)
            $result->{'state'} = 'error-no-count';

        $load_in_db = []; $item_info = [];
        foreach ($items as $item_data)
        {
            $item = Item::find($item_data->id);
            if($item == null || (!is_numeric($item_data->count) || (int)$item_data->count <= 0))
            {
                $result->{'state'} = 'no-items-data';
                break;
            }
            $item_info[] = [
                'name' => $item->name,
                'code' => $item->code,
                'quantity' => (int)$item_data->count,
            ];
            $load_in_db[] = [
                'item_id' => $item->id,
                'count'   => (int)$item_data->count,
            ];
        }
        $user = \Auth::user();
        if($user->warehouses == null)
        {
            $result->{'state'} = 'no-warehouses';
            echo json_encode($result); exit();
        }
        $wh_id = $user->warehouses->warehouse->id;

        foreach ($load_in_db as $item_data)
        {
            $find_in_db = MainWarehouse::where('items_id', $item_data['item_id'])->where('warehouses_id', $wh_id)->first();
            if($find_in_db == null)
                MainWarehouse::create([
                    'warehouses_id' => $wh_id,
                    'items_id'      => $item_data['item_id'],
                    'quantity'      => $item_data['count'],
                ]);
            else
            {
                $find_in_db->quantity += $item_data['count'];
                $find_in_db->save();
            }
            $result->{'state'} = 'success';
        }
        $result->{'items'} = $item_info;
        echo json_encode($result);
        exit();
    }
}
