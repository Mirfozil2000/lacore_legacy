<?php

namespace App\Http\Controllers\MainWarehouse;

use App\Facades\YearMonth;
use App\Models\Wallet;
use App\Models\Warehouses\MainWarehouse;
use App\Models\Base\Region;
use App\Models\Distributors\DistributorOrder;
use App\Models\Distributors\DistributorOrderItem;
use App\Models\UserDealer;
use App\Models\UserStateHistories;
use App\Models\UserTitle;
use App\Models\Warehouses\Warehouse;
use App\Models\Warehouses\WarehouseDeletedItem;
use App\Models\Warehouses\WarehouseOrder;
use App\Models\Warehouses\WarehouseOrderItem;
use App\User;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;

class IndexController extends Controller
{
    public function show()
    {
        $items_sold_distributors = DistributorOrderItem::join('distributors_orders',
            'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
            ->where('distributors_orders.year_month', YearMonth::now())
            ->sum('distributors_orders_items.quantity');

        $items_sold_dealers = WarehouseOrder::where('year_month', YearMonth::now())
            ->sum('quantity');

        $price_dealer = WarehouseOrderItem::join('warehouses_orders',
            'warehouses_orders.id', '=', 'warehouses_orders_items.warehouses_orders_id')
            ->where('warehouses_orders.year_month', YearMonth::now())
            ->sum(DB::raw('warehouses_orders_items.price * warehouses_orders_items.quantity'));

        $has_new_transaction = WarehouseOrder::where('warehouses_orders_status_id', 2)->count();

        return view('main_dealer.index', [
            'page_title' => 'Панель управления',
            'page_name' => 'Главная страница',
            'transactions' => $this->distributor_orders(YearMonth::now()),
            'profit_orders' => $this->profit_orders(YearMonth::now()),
            'distributors_count' => $this->new_distributors(Date('Y'), Date('m')),
            'items_sold_distributors' => $items_sold_distributors,
            'items_sold_dealers' => $items_sold_dealers,
            'price_dealer' => $price_dealer,
            'main_warehouses_items' => MainWarehouse::sum('quantity'),
            'has_new_transaction' => $has_new_transaction,
        ]);
    }

    public function new_distributors($year = null, $month = null)
    {
        if($year == null)
            $year = date("Y");
        if($month == null)
            $month = date("m");

        return User::whereMonth('created_at', '=', $month)->whereYear('created_at', '=', $year)->count();
    }

    public function profit_orders($year_month = null)
    {
        if($year_month == null)
        {
            $year = date("Y");
            $month = date("m");
            $year_month = $year*100 + $month;
        }
        $total_profit = 0;
        $orders = DistributorOrder::where('year_month', $year_month)->with('items')->get();

        foreach ($orders as $order)
        {
            foreach ($order->items as $item)
                $total_profit += $item->item->price*$item->quantity;
        }

        return $total_profit;
    }

    public function distributor_orders($year_month = null)
    {
        if($year_month == null)
        {
            $year = date("Y");
            $month = date("m");
            $year_month = $year*100 + $month;
        }
        return $count_orders = DistributorOrder::where('year_month', $year_month)->count();
    }


    public function sales_statistics()
    {
        $result = new \stdClass();
        $data = [];
        foreach (YearMonth::dates_range(10, 0, 1) as $year_month)
        {
            $count = WarehouseOrderItem::join('warehouses_orders',
                'warehouses_orders.id', '=', 'warehouses_orders_items.warehouses_orders_id')
                ->where('warehouses_orders.year_month', $year_month)
                ->sum('warehouses_orders_items.quantity');
            $data[] = [
                'year_month' => mb_substr($year_month, 0, 4).'-'. mb_substr($year_month, 4),
                'count' => $count,
            ];
        }
        $result->{'data'} = $data;
        $result->{'state'} = 'success';
        echo json_encode($result);
        exit();
    }

    public function sales_money_statistics()
    {
        $result = new \stdClass();
        $data = [];
        foreach (YearMonth::dates_range(10, 0, 1) as $year_month)
        {
            $money = WarehouseOrderItem::join('warehouses_orders',
                'warehouses_orders.id', '=', 'warehouses_orders_items.warehouses_orders_id')
                ->where('warehouses_orders.year_month', $year_month)
                ->sum(DB::raw('warehouses_orders_items.price * warehouses_orders_items.quantity'));

            $data[] = [
                'year_month' => mb_substr($year_month, 0, 4).'-'. mb_substr($year_month, 4),
                'money' => $money,
            ];
        }
        $result->{'data'} = $data;
        $result->{'state'} = 'success';
        echo json_encode($result);
        exit();
    }
}
