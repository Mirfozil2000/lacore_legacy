<?php

namespace App\Exports\DataExport;

use App\Models\Base\Item;
use App\Models\Distributors\DistributorOrder;
use Illuminate\Support\Facades\DB;
use Maatwebsite\Excel\Concerns\FromCollection;
use App\Models\UserStateHistories;
use App\User;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\FromArray;

class ItemByWarehouseExport implements FromArray, WithHeadings, ShouldAutoSize
{
    static $warehousesId = null;
    static $year_month = 0;


    public function array() : array
    {
        $price = []; $bonus = []; $item_db = [];
        if(static::$warehousesId != null)
        {
            $price = DistributorOrder::join('distributors_orders_items',
                'distributors_orders_items.distributors_orders_id', '=', 'distributors_orders.id')
                ->where('distributors_orders.warehouses_id', ItemByWarehouseExport::$warehousesId)
                ->where('distributors_orders.year_month', ItemByWarehouseExport::$year_month)
                ->where('distributors_orders.distributors_orders_status_id', 3)
                ->sum(DB::raw('distributors_orders_items.price * distributors_orders_items.quantity'));
            $bonus = DistributorOrder::join('distributors_orders_items',
                'distributors_orders_items.distributors_orders_id', '=', 'distributors_orders.id')
                ->where('distributors_orders.warehouses_id', ItemByWarehouseExport::$warehousesId)
                ->where('distributors_orders.year_month', ItemByWarehouseExport::$year_month)
                ->where('distributors_orders.distributors_orders_status_id', 3)
                ->sum(DB::raw('distributors_orders_items.points * distributors_orders_items.quantity'));

            $items_db = DistributorOrder::join('distributors_orders_items',
                'distributors_orders_items.distributors_orders_id', '=', 'distributors_orders.id')
                ->where('distributors_orders.warehouses_id', ItemByWarehouseExport::$warehousesId)
                ->where('distributors_orders.year_month', ItemByWarehouseExport::$year_month)
                ->where('distributors_orders.distributors_orders_status_id', 3)
                ->where('distributors_orders_items.promotion', false)
                ->select(['distributors_orders_items.*'])
                ->get();

            $promotion_items_db = DistributorOrder::join('distributors_orders_items',
                'distributors_orders_items.distributors_orders_id', '=', 'distributors_orders.id')
                ->where('distributors_orders.warehouses_id', ItemByWarehouseExport::$warehousesId)
                ->where('distributors_orders.year_month', ItemByWarehouseExport::$year_month)
                ->where('distributors_orders.distributors_orders_status_id', 3)
                ->where('distributors_orders_items.promotion', true)
                ->select(['distributors_orders_items.*'])
                ->get();
        }
        else
        {
            $price = DistributorOrder::join('distributors_orders_items',
                'distributors_orders_items.distributors_orders_id', '=', 'distributors_orders.id')
                ->where('distributors_orders.year_month', ItemByWarehouseExport::$year_month)
                ->where('distributors_orders.distributors_orders_status_id', 3)
                ->sum(DB::raw('distributors_orders_items.price * distributors_orders_items.quantity'));
            $bonus = DistributorOrder::join('distributors_orders_items',
                'distributors_orders_items.distributors_orders_id', '=', 'distributors_orders.id')
                ->where('distributors_orders.year_month', ItemByWarehouseExport::$year_month)
                ->where('distributors_orders.distributors_orders_status_id', 3)
                ->sum(DB::raw('distributors_orders_items.points * distributors_orders_items.quantity'));

            $items_db = DistributorOrder::join('distributors_orders_items',
                'distributors_orders_items.distributors_orders_id', '=', 'distributors_orders.id')
                ->where('distributors_orders.year_month', ItemByWarehouseExport::$year_month)
                ->where('distributors_orders.distributors_orders_status_id', 3)
                ->where('distributors_orders_items.promotion', false)
                ->select(['distributors_orders_items.*'])
                ->get();

            $promotion_items_db = DistributorOrder::join('distributors_orders_items',
                'distributors_orders_items.distributors_orders_id', '=', 'distributors_orders.id')
                ->where('distributors_orders.year_month', ItemByWarehouseExport::$year_month)
                ->where('distributors_orders.distributors_orders_status_id', 3)
                ->where('distributors_orders_items.promotion', true)
                ->select(['distributors_orders_items.*'])
                ->get();
        }


        $items = [];
        foreach ($items_db as $item)
        {
            if(!isset($items[$item->items_id]))
                $items[$item->items_id] = [
                    'count' => $item->quantity,
                    'price' => $item->price*$item->quantity,
                    'points'=> $item->points*$item->quantity,
                    'single_points' => $item->points,
                    'single_price' => $item->price,
                ];
            else
            {
                $items[$item->items_id]['count'] +=  $item->quantity;
                $items[$item->items_id]['price'] +=  $item->price*$item->quantity;
                $items[$item->items_id]['points'] +=  $item->points*$item->quantity;
            }
        }

        $promotion_items = [];
        foreach ($promotion_items_db as $item)
        {
            if(!isset($promotion_items[$item->items_id]))
                $promotion_items[$item->items_id] = [
                    'count' => $item->quantity,
                    'price' => $item->price*$item->quantity,
                    'points'=> $item->points*$item->quantity,
                    'single_points' => $item->points,
                    'single_price' => $item->price,
                    'promotion' => true,
                ];
            else
            {
                $promotion_items[$item->items_id]['count'] +=  $item->quantity;
                $promotion_items[$item->items_id]['price'] +=  $item->price*$item->quantity;
                $promotion_items[$item->items_id]['points'] +=  $item->points*$item->quantity;
            }
        }

        $result = [];
        $sum = 0;
        foreach ($items as $id=>$data)
        {
            $item_db = Item::find($id);
            $slice = [];
            $slice[0] = $item_db->code;
            $slice[1] = $item_db->name;
            $slice[2] = $data['single_points'];
            $slice[3] = $data['single_price'];
            $slice[4] = $data['count'];
            $slice[5] = $data['points'];
            $slice[6] = number_format($data['price'], 0);
            $result[] = $slice;
        }

        foreach ($promotion_items as $id=>$data)
        {
            $item_db = Item::find($id);
            $slice = [];
            $slice[0] = $item_db->code;
            $slice[1] = '**Акционный**'.$item_db->name;
            $slice[2] = $data['single_points'];
            $slice[3] = $data['single_price'];
            $slice[4] = $data['count'];
            $slice[5] = $data['points'];
            $slice[6] = number_format($data['price'], 0);
            $result[] = $slice;
        }

        $result[] = [
            0 => '',
            1 => '',
            2 => '',
            3 => '',
            4 => '',
            5 => 'Итого: '.$bonus,
            6 => 'Итого: '.number_format($price, 0),
        ];
        return $result;
    }


    public function headings(): array
    {
        return [
            'Код',
            'Название',
            'Баллы(1шт)',
            'Цена(1шт)',
            'Продано',
            'Сумма баллов',
            'Сумма продаж'
        ];
    }
}
