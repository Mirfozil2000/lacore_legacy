<?php

namespace App\Http\Controllers\Dealer;

use App\Http\Middleware\Distributor;
use App\Models\Dealers\DealerWarehouseItem;
use App\Models\Distributors\UserDistributor;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\Distributors\DistributorOrderItem;
use App\Models\Warehouses\WarehouseOrderItem;
use App\Models\Warehouses\WarehouseOrder;
use App\User;
use App\Models\Distributors\DistributorOrder;
use Auth;
use App\Facades\YearMonth;

class IndexController extends Controller
{
    public function show()
    {
        if(Auth::user()->roles_id == 1) {
            return redirect()->route('main_page_for_all');
        }
        $warehouses_id = Auth::user()->warehouses->warehouse->id;
        $d_count = DistributorOrderItem::join('distributors_orders',
            'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
            ->where('distributors_orders.year_month', YearMonth::now())
            ->where('distributors_orders.warehouses_id', $warehouses_id)
            ->sum('distributors_orders_items.quantity');

        $w_count = WarehouseOrderItem::join('warehouses_orders',
            'warehouses_orders.id', '=', 'warehouses_orders_items.warehouses_orders_id')
            ->where('warehouses_orders.year_month', YearMonth::now())
            ->where('warehouses_orders.warehouses_id', $warehouses_id)
            ->where('warehouses_orders.warehouses_orders_status_id', 1)
            ->sum('warehouses_orders_items.quantity');

        $regs_users = User::join('users_distributors',
            'users_distributors.users_id', '=', 'users.id')
            ->where('users_distributors.warehouses_id', $warehouses_id)
            ->orderByDesc('users.created_at')
            ->select(['users.*'])->limit(20)->get();

        return view('dealers.index', [
            'page_title' => 'Панель управления',
            'page_name' => 'Главная страница',
            'profit_orders' => $this->profit_orders(),
            'transactions' => $this->distributor_orders(),
            'distributors_count' => $this->new_distributors(),
            'dealer_count_items' => DealerWarehouseItem::where('warehouses_id', $warehouses_id)
                                        ->sum('quantity'),
            'items_sold_distributors' => $d_count,
            'items_get_from_main_warehouses' => $w_count,
            'regs_users' => $regs_users,
        ]);
    }


    public function new_distributors($year = null, $month = null)
    {
        if($year == null)
            $year = date("Y");
        if($month == null)
            $month = date("m");

        return UserDistributor::join('users',
            'users.id', 'users_distributors.users_id')
            ->where('users_distributors.warehouses_id', Auth::user()->warehouses->warehouse->id)
            ->whereMonth('users.created_at', '=', $month)->whereYear('users.created_at', '=', $year)->count();
    }

    public function profit_orders()
    {
        $total_profit = 0;
        $orders = DistributorOrder::where('warehouses_id', Auth::user()->warehouses->warehouse->id)
            ->where('year_month', YearMonth::now())
            ->with('items')
            ->get();

        foreach ($orders as $order)
        {
            foreach ($order->items as $item)
                $total_profit += $item->item->price*$item->quantity;
        }

        return $total_profit;
    }

    public function distributor_orders()
    {
        return $count_orders = DistributorOrder::where('year_month', YearMonth::now())
            ->where('warehouses_id', Auth::user()->warehouses->warehouse->id)
            ->count();
    }


    public function count_transactions()
    {
        $result = new \stdClass();
        $data = []; $warehouses_id = Auth::user()->warehouses->warehouse->id;

        foreach (YearMonth::dates_range(10, 0, 1) as $year_month)
        {
            $d_count = DistributorOrderItem::join('distributors_orders',
                'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
                ->where('distributors_orders.year_month', $year_month)
                ->where('distributors_orders.warehouses_id', $warehouses_id)
                ->sum('distributors_orders_items.quantity');

            $count = WarehouseOrderItem::join('warehouses_orders',
                'warehouses_orders.id', '=', 'warehouses_orders_items.warehouses_orders_id')
                ->where('warehouses_orders.year_month', $year_month)
                ->where('warehouses_orders.warehouses_id', $warehouses_id)
                ->where('warehouses_orders.warehouses_orders_status_id', 1)
                ->sum('warehouses_orders_items.quantity');
            $data[] = [
                'year_month' => mb_substr($year_month, 0, 4).'-'. mb_substr($year_month, 4),
                'count_distributors' => $d_count,
                'count_main_warehouses' => $count,
            ];
        }

        $result->{'data'} = $data;
        $result->{'state'} = 'success';
        echo json_encode($result);
        exit();
    }

    public function money_transactions()
    {
        $result = new \stdClass();
        $data = []; $warehouses_id = Auth::user()->warehouses->warehouse->id;

        foreach (YearMonth::dates_range(10, 0, 1) as $year_month)
        {
            $distributors_money = DistributorOrderItem::join('distributors_orders',
                'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
                ->where('distributors_orders.year_month', $year_month)
                ->where('distributors_orders.warehouses_id', $warehouses_id)
                ->sum(\DB::raw('distributors_orders_items.quantity * distributors_orders_items.price'));

            $money_main_warehouses = WarehouseOrderItem::join('warehouses_orders',
                'warehouses_orders.id', '=', 'warehouses_orders_items.warehouses_orders_id')
                ->where('warehouses_orders.year_month', $year_month)
                ->where('warehouses_orders.warehouses_id', $warehouses_id)
                ->where('warehouses_orders.warehouses_orders_status_id', 1)
                ->sum(\DB::raw('warehouses_orders_items.quantity * warehouses_orders_items.price'));
            $data[] = [
                'year_month' => mb_substr($year_month, 0, 4).'-'. mb_substr($year_month, 4),
                'money_distributors' => $distributors_money,
                'money_main_warehouses' => $money_main_warehouses,
            ];
        }

        $result->{'data'} = $data;
        $result->{'state'} = 'success';
        echo json_encode($result);
        exit();
    }

}
