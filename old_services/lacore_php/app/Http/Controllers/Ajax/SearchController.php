<?php

namespace App\Http\Controllers\Ajax;

use App\Models\Base\Item;
use App\Models\Dealers\DealerWarehouseItem;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;

class SearchController extends Controller
{
    public function search_items(Request $request, $mode = null)
    {
        global $value;
        $value = $request->input('value', null);
        $result = new \stdClass();
        if ($value == null)
            return response()->json(['state' => 'error']);
        $items = [];

        if($mode == null)
            $items = Item::where('name', 'LIKE', '%'.$value.'%')->orWhere('code', 'LIKE', '%'.$value.'%')->limit(10)->get();
        elseif($mode == 'only_main')
            $items = Item::join('main_warehouses_items',
                'main_warehouses_items.items_id', '=', 'items.id')
                ->where(function ($query)
                {
                    global $value;
                    $query->where('items.code', 'LIKE', '%'.$value.'%')
                        ->orWhere('items.name', 'LIKE', '%'.$value.'%');
                })
                ->limit(10)
                ->select(['items.*'])
                ->get();
        elseif($mode == 'only_warehouses')
            $items = Item::join('dealers_warehouses_items',
                'dealers_warehouses_items.items_id', '=', 'items.id')
                ->where('dealers_warehouses_items.warehouses_id', Auth::user()->warehouses->warehouse->id)
                ->where(function ($query)
                {
                    global $value;
                    $query->where('items.code', 'LIKE', '%'.$value.'%')
                        ->orWhere('items.name', 'LIKE', '%'.$value.'%');
                })
                ->limit(10)
                ->select(['items.*', 'dealers_warehouses_items.quantity'])
                ->get();

        $result->{'state'} = 'success'; $result->{'items'} = [];
        $result->{'mode'} = $mode;
        if(count($items) > 0)
        {
            $result->{'items'} = $items;
        }
        echo json_encode($result);
        exit();
    }

    public function search_item_by_id(Request $request, $mode = null)
    {
        $item_id = $request->input('id', null);
        $item = [];
        if(Auth::user()->roles_id != 4)
        {
            if($mode == null)
                $item = Item::join('dealers_warehouses_items',
                    'dealers_warehouses_items.items_id', '=', 'items.id')
                    ->where('dealers_warehouses_items.warehouses_id', Auth::user()->warehouses->warehouse->id)
                    ->where('items.id', $item_id)
                    ->where('dealers_warehouses_items.items_id', $item_id)
                    ->select(['items.*', 'dealers_warehouses_items.quantity'])
                    ->first();
            else
                $item = Item::join('main_warehouses_items',
                    'main_warehouses_items.items_id', '=', 'items.id')
                    ->where('items.id', $item_id)
                    ->where('main_warehouses_items.items_id', $item_id)
                    ->select(['items.*', 'main_warehouses_items.quantity'])
                    ->first();
        }
        elseif(Auth::user()->roles_id == 4)
        {
            $item = Item::where('items.id', $item_id)
                ->select(['items.*'])
                ->first();
        }


        $result = new \stdClass();
        if($item == null)
            $result->{'state'} = 'not-founded';
        else
            $result->{'state'} = 'success';

        $result->{'item'} = $item;
        echo json_encode($result);
        exit();
    }
}
