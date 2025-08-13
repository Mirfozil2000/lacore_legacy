<?php

namespace App\Http\Controllers\Ajax;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\Warehouses\WarehouseOrderItem;
use App\Facades\YearMonth;
use App\Models\Distributors\DistributorOrderItem;

class MovementItemController extends Controller
{
    /*
     * Ajax Movement items from main(count)
     */
    public function from_main()
    {
        $count_items_from_main_warehouse = 0;
        $count_items_from_main_warehouse_before = 0;
        if(date('m') != 1)
        {
            $count_items_from_main_warehouse = WarehouseOrderItem::join('warehouses_orders',
            'warehouses_orders.id', '=', 'warehouses_orders_items.warehouses_orders_id')
            ->whereBetween('warehouses_orders.created_at', [date('Y').'-'.(date('m')).'-01 00:00:00', [date('Y').'-'.(date('m')).'-'.date('d').' 23:59:59']])
            ->sum('warehouses_orders_items.quantity');

            $count_items_from_main_warehouse_before = WarehouseOrderItem::join('warehouses_orders',
                'warehouses_orders.id', '=', 'warehouses_orders_items.warehouses_orders_id')
                ->whereBetween('warehouses_orders.created_at', [date('Y').'-'.(date('m')-1).'-01 00:00:00', [date('Y').'-'.(date('m')-1).'-'.date('d').' 23:59:59']])
                ->sum('warehouses_orders_items.quantity');
        }
        else
        {
            $count_items_from_main_warehouse = WarehouseOrderItem::join('warehouses_orders',
                'warehouses_orders.id', '=', 'warehouses_orders_items.warehouses_orders_id')
                ->whereBetween('warehouses_orders.created_at', [date('Y').'-'.(date('m')).'-01 00:00:00', [date('Y').'-'.(date('m')).'-'.date('d').' 23:59:59']])
                ->sum('warehouses_orders_items.quantity');

            $count_items_from_main_warehouse_before = WarehouseOrderItem::join('warehouses_orders',
                'warehouses_orders.id', '=', 'warehouses_orders_items.warehouses_orders_id')
                ->whereBetween('warehouses_orders.created_at', [(date('Y')-1).'-'.(12).'-01 00:00:00', [(date('Y')-1).'-'.(12).'-'.date('d').' 23:59:59']])
                ->sum('warehouses_orders_items.quantity');
        }

        $result = new \stdClass();
        $result->{'from_main'} = $count_items_from_main_warehouse;
        $result->{'from_main_previous'} = $count_items_from_main_warehouse_before;
        $result->{'difference'} = $count_items_from_main_warehouse - $count_items_from_main_warehouse_before;

        echo json_encode($result);
        exit();
    }

    /*
    * Ajax Movement items to distributors(count)
    */
    public function to_distributors()
    {
        $count_items_from_main_warehouse = 0;
        $count_items_from_main_warehouse_before = 0;
        if(date('m') != 1)
        {

            $count_items_from_main_warehouse = DistributorOrderItem::join('distributors_orders',
                'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
                ->whereBetween('distributors_orders.created_at', [date('Y').'-'.(date('m')).'-01 00:00:00', date('Y').'-'.(date('m')).'-'.date('d').' 23:59:59'])
                ->sum('distributors_orders_items.quantity');


            $count_items_from_main_warehouse_before = DistributorOrderItem::join('distributors_orders',
                'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
                ->whereBetween('distributors_orders.created_at', [date('Y').'-'.(date('m')-1).'-01 00:00:00', date('Y').'-'.(date('m')-1).'-'.date('d').' 23:59:59'])
                ->sum('distributors_orders_items.quantity');
        }
        else
        {
            $count_items_from_main_warehouse = DistributorOrderItem::join('distributors_orders',
                'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
                ->whereBetween('distributors_orders.created_at', [date('Y').'-'.(date('m')).'-01 00:00:00', date('Y').'-'.(date('m')).'-'.date('d').' 23:59:59'])
                ->sum('distributors_orders_items.quantity');


            $count_items_from_main_warehouse_before = DistributorOrderItem::join('distributors_orders',
                'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
                ->whereBetween('distributors_orders.created_at', [(date('Y')-1).'-'.(12).'-01 00:00:00', (date('Y')-1).'-'.(12).'-'.date('d').' 23:59:59'])
                ->sum('distributors_orders_items.quantity');
        }

        $result = new \stdClass();
        $result->{'to_distributors'} = $count_items_from_main_warehouse;
        $result->{'to_distributors_previous'} = $count_items_from_main_warehouse_before;
        $result->{'difference'} = $count_items_from_main_warehouse - $count_items_from_main_warehouse_before;

        echo json_encode($result);
        exit();
    }

    /*
     * Ajax Movement items from main(money)
     */
    public function money_from_main()
    {
        $count_items_from_main_warehouse = WarehouseOrderItem::join('warehouses_orders',
            'warehouses_orders.id', '=', 'warehouses_orders_items.warehouses_orders_id')
            ->whereBetween('warehouses_orders.created_at', [date('Y').'-'.(date('m')).'-01 00:00:00', [date('Y').'-'.(date('m')).'-'.date('d').' 23:59:59']])
            ->select(['warehouses_orders_items.quantity', 'warehouses_orders_items.items_id'])->with('items')->get();

        $sum = 0;
        foreach ($count_items_from_main_warehouse as $order)
        {
            $sum += $order->quantity * $order->items->price;
        }

        $result = new \stdClass();
        $result->{'money'} = number_format($sum, 0);
        echo json_encode($result);
        exit();
    }
}
