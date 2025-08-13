<?php

namespace App\Http\Controllers\Admin;

use App\Facades\YearMonth;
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
            ->where('warehouses_id', '!=', 2)
            ->where('warehouses_orders.warehouses_orders_status_id', 1)
            ->sum('quantity');

        $price_dealer = WarehouseOrderItem::join('warehouses_orders',
            'warehouses_orders.id', '=', 'warehouses_orders_items.warehouses_orders_id')
            ->where('warehouses_orders.year_month', YearMonth::now())
            ->sum(DB::raw('warehouses_orders_items.price * warehouses_orders_items.quantity'));


        $money_all = UserStateHistories::where('year_month', YearMonth::previous())->sum(
        DB::raw('users_states_histories.personal_bonus + 
                users_states_histories.step_bonus + 
                users_states_histories.level_bonus + 
                users_states_histories.director_bonus')
        ) * 4000;


        $money_leaders = UserStateHistories::where('year_month', YearMonth::previous())->where('users_titles_id', '>=', 9)->sum(
                DB::raw('users_states_histories.personal_bonus + 
                users_states_histories.step_bonus + 
                users_states_histories.level_bonus + 
                users_states_histories.director_bonus')
            ) * 4000;

        $leaders = [];
        for($i = 7; $i <= 17; $i++)
        {
            $leaders[] = [
                'name' => UserTitle::find($i)->name,
                'count' => UserStateHistories::where('users_titles_id', $i)->where('year_month', YearMonth::previous())->count(),
            ];
        }

        $main_warehouses = WarehouseOrder::where('year_month', YearMonth::now())->where('warehouses_orders.warehouses_orders_status_id', 1)->count();
        $dealer_warehosues = DistributorOrder::where('year_month', YearMonth::now())->count();

        return view('admin.index', [
            'page_title' => 'Панель управления',
            'page_name' => 'Главная страница',
            'transactions' => $this->distributor_orders(YearMonth::now()),
            'profit_orders' => $this->profit_orders(YearMonth::now()),
            'distributors_count' => $this->new_distributors(Date('Y'), Date('m')),
            'items_sold_distributors' => $items_sold_distributors,
            'items_sold_dealers' => $items_sold_dealers,
            'price_dealer' => $price_dealer,
            'leaders' => $leaders,
            'money' => $money_all,
            'money_leaders' => $money_leaders,
            'main_warehouses' => $main_warehouses,
            'dealer_warehosues' => $dealer_warehosues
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

    /*
     * Самые продающие регионы
     */
    public function pie_warehouses_regions()
    {
        $now = YearMonth::now();
        $regions_warehouses = [];
        $warehouses = Warehouse::orderBy('regions_id')->get();

        foreach ($warehouses as $warehouse)
        {
            if(isset($regions_warehouses[$warehouse->regions_id]))
                $regions_warehouses[$warehouse->regions_id][] = [
                    'warehouses_id' => $warehouse->id,
                ];
            else
            {
                $regions_warehouses[$warehouse->regions_id] = [];
                $regions_warehouses[$warehouse->regions_id][] = [
                    'warehouses_id' => $warehouse->id,
                ];
            }
        }

        /*
         * Перебираем по регионам склады
         */
        $count_items_by_region_now = 0;
        $count_items_by_region_previous = 0;
        $result_data = [];
        foreach ($regions_warehouses as $region_id=>$warehouses_id)
        {
            $now = DistributorOrderItem::join('distributors_orders',
                'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
                ->join('warehouses', 'warehouses.id', '=', 'distributors_orders.warehouses_id')
                ->where('warehouses.regions_id', $region_id)
                ->where('distributors_orders.year_month', YearMonth::now())
                ->sum(DB::raw('distributors_orders_items.price * distributors_orders_items.quantity'));

            $previous = DistributorOrderItem::join('distributors_orders',
                'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
                ->join('warehouses', 'warehouses.id', '=', 'distributors_orders.warehouses_id')
                ->where('warehouses.regions_id', $region_id)
                ->where('distributors_orders.year_month', YearMonth::previous())
                ->sum(DB::raw('distributors_orders_items.price * distributors_orders_items.quantity'));
            if($now == 0 && $previous == 0)
                continue;


            if(Region::find($region_id)->name == 'Ташкентская область')
            {
                $count_items_by_region_now = [
                    'region' => 'Таш. Обл',
                    'count'  => $now,
                ];

                $count_items_by_region_previous = [
                    'region' => 'Таш. Обл',
                    'count'  => $previous,
                ];
            }
            else
            {
                $region_name = Region::find($region_id)->name;
                $count_items_by_region_now = [
                    'region' => (mb_strlen($region_name) > 11) ? mb_substr($region_name, 0, 11).'.' : $region_name,
                    'count'  => $now,
                ];

                $count_items_by_region_previous = [
                    'region' => (mb_strlen($region_name) > 11) ? mb_substr($region_name, 0, 11).'.' : $region_name,
                    'count'  => $previous,
                ];
            }

            $result_data[] = [
                0 => $count_items_by_region_now,
                1 => $count_items_by_region_previous,
            ];
        }
        $result = new \stdClass();
        $result->{'data'} = $result_data;
        $result->{'now'} = mb_substr(YearMonth::now(), 0, 4).'-'.mb_substr(YearMonth::now(), 4);
        $result->{'previous'} = mb_substr(YearMonth::previous(), 0, 4).'-'.mb_substr(YearMonth::previous(), 4);
        $result->{'state'} = 'success';

        echo json_encode($result);
        exit();
    }

    /*
     * Выплаты в сеть
     */
    public function line_states_histories()
    {
        $moneys = [];
        foreach(YearMonth::dates_range(14, 1, 1) as $year_month)
        {
            $bonus = UserStateHistories::where('year_month', $year_month)->sum(
                DB::raw('users_states_histories.personal_bonus + 
                users_states_histories.step_bonus + 
                users_states_histories.level_bonus + 
                users_states_histories.director_bonus')
            );
            $distrib_m =  DistributorOrderItem::join('distributors_orders',
                'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
                ->where('distributors_orders.year_month', $year_month)
                ->sum(DB::raw('distributors_orders_items.price * distributors_orders_items.quantity'));;
            $moneys[] = [
                'year_month' => mb_substr($year_month, 0, 4).'-'.mb_substr($year_month, 4),
                'bonus' => $bonus*4000,
                'distributors' => $distrib_m,
            ];
        }
        $result = new \stdClass();
        $result->{'top_manager'} = UserStateHistories::where('year_month', YearMonth::previous())->where('users_titles_id', 9)->count();
        $result->{'directors'} = UserStateHistories::where('year_month', YearMonth::previous())->where('users_titles_id', '>=', 10)->count();
        $result->{'consult'} = UserStateHistories::where('year_month', YearMonth::previous())->where('users_titles_id', '<=', 6)->count();
        $result->{'data'} = $moneys;
        $result->{'state'} = 'success';

        echo json_encode($result);
        exit();
    }
}
