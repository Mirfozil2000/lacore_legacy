<?php

namespace App\Http\Controllers\Dealer;

use App\Facades\YearMonth;
use App\Models\Base\Item;
use App\Models\Dealers\DealerWarehouseItem;
use App\Models\Distributors\DistributorOrder;
use App\Models\Distributors\DistributorOrderItem;
use App\Models\Distributors\UserDistributor;
use App\Models\Salary\SalaryCalculate;
use App\Models\UserPoint;
use App\Models\UserPointByDate;
use App\Models\Wallet;
use App\Models\WalletHistories;
use App\Models\WalletOperation;
use App\Models\Warehouses\Warehouse;
use App\User;
use function foo\func;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Yajra\DataTables\Facades\DataTables;

class DistributorTransactionController extends Controller
{
    /*
     * Показывет все заказы дистрибьюторов
     * HTML
     */
    public function show_all()
    {
        $warehouses_id = Auth::user()->warehouses->warehouse->id;
        $orders_now = DistributorOrder::where('year_month', YearMonth::now())
            ->where('warehouses_id', $warehouses_id)
            ->count();
        $orders_previous = DistributorOrder::where('year_month', YearMonth::previous())
            ->where('warehouses_id', $warehouses_id)
            ->count();

        $orders = [];
        $orders_items = [];
        foreach (YearMonth::dates_range(8, 0, 1) as $year_month)
        {
            $orders[] = [
                'count' => DistributorOrder::where('year_month', $year_month)
                    ->where('warehouses_id', $warehouses_id)
                    ->count(),
                'year_month' => $year_month,
            ];

            $orders_items[] = [
                'count' => DistributorOrder::join('distributors_orders_items',
                    'distributors_orders_items.distributors_orders_id', 'distributors_orders.id')
                    ->where('distributors_orders.year_month', $year_month)
                    ->where('distributors_orders.warehouses_id', $warehouses_id)
                    ->sum('distributors_orders_items.quantity'),
                'year_month' => $year_month,
            ];
        }

        return view('dealers.orders', [
            'page_title' => 'Панель управления',
            'page_name' => 'Все заказы дилера '.Auth::user()->full_name,
            'orders_now' => $orders_now,
            'orders_previous' => $orders_previous,
            'orders' => $orders,
            'orders_items' => $orders_items,
        ]);
    }

    /*
     * Детализация заказа дилера дистрибьютору
     * HTML
     */
    public function show_detail_order($id = null)
    {
        $order = DistributorOrder::find($id);
        if($order == null)
            return abort(404);

        $quantity_items = DistributorOrderItem::where('distributors_orders_id', $order->id)
            ->sum('quantity');
        $money_items    = DistributorOrderItem::where('distributors_orders_id', $order->id)
            ->sum(DB::raw('quantity*price'));
        $points_items   = DistributorOrderItem::where('distributors_orders_id', $order->id)
            ->sum(DB::raw('quantity*points'));


        return view('dealers.detail_order', [
            'page_title' => 'Панель управления',
            'page_name' => 'Детализация заказа дистрибьютору',
            'order' => $order,
            'quantity_items' => $quantity_items,
            'order_money' => $money_items,
            'points_items' => $points_items,
        ]);
    }

    /*
     * Страница создания заказа дистрибьютора
     * HTML
     */
    public function show_add_form()
    {
        $warehouse = Auth::user()->warehouses->warehouse;
        $distributors_all = UserDistributor::join('users',
            'users.id', '=', 'users_distributors.users_id')
            ->where('users_distributors.warehouses_id', $warehouse->id)
            ->count();
        $distributors_active = UserDistributor::join('users',
            'users.id', '=', 'users_distributors.users_id')
            ->where('users_distributors.warehouses_id', $warehouse->id)
            ->where('users.is_active', true)
            ->count();

        return view('dealers.add_order', [
            'page_title' => 'Панель управления',
            'page_name' => 'Создание транзакции дистрибьютору',
            'warehouses' => $warehouse,
            'distributors_all' => $distributors_all,
            'distributors_active' => $distributors_active,
        ]);
    }

    /*
     * Удаление заказа пользователя
     * POST API AJAX
     */
    public function remove_order($id = null)
    {
        $order = DistributorOrder::find($id);
        $warehouse = null;
        if(Auth::user()->roles_id == 1 || Auth::user()->roles_id == 4)
            $warehouse = Warehouse::find($order->warehouses_id);
        else
            $warehouse = Auth::user()->warehouses->warehouse;

        if($order == null || (Auth::user()->roles_id != 3 && Auth::user()->roles_id != 1 && Auth::user()->roles_id != 4 && Auth::user()->roles_id != 5) || !Auth::user()->is_active)
            return "error";
        if($order->warehouses_id != $warehouse->id && (Auth::user()->roles_id != 1 && Auth::user()->roles_id != 4))
            return "error";
        if(!$order->is_deletable())
            return "error";

        $dealer_money = 0;
        $distributor_points = 0;
        foreach ($order->items as $item)
        {
            $dealer_money += $item->quantity*$item->price;
            $distributor_points += $item->quantity*$item->points;
            $dealer_item = DealerWarehouseItem::where('warehouses_id', $warehouse->id)->where('items_id', $item->items_id)->first();
            if($dealer_item == null)
            {
                DealerWarehouseItem::create([
                    'items_id' => $item->items_id,
                    'quantity' => $item->quantity,
                    'warehouses_id' => $warehouse->id,
                ]);
            }
            else
            {
                $dealer_item->quantity += $item->quantity;
                $dealer_item->save();
            }
            $item->delete();
        }
        $dealer_wallet = Wallet::where('users_id', $order->users_dealers_id)->first();
        $dealer_wallet->money += $dealer_money;
        $dealer_wallet->save();

        WalletHistories::create([
            'operation_type' => 5,
            'money' => $dealer_money,
            'users_wallets_id' => $dealer_wallet->id,
        ]);

        if($order->from_wallet > 0)
        {
            $distributor_wallet = Wallet::where('users_id', $order->users_distributors_id)->first();
            $distributor_wallet->money += $order->from_wallet;
            $distributor_wallet->save();

            WalletHistories::create([
                'operation_type' => 5,
                'money' => $order->from_wallet,
                'users_wallets_id' => $distributor_wallet->id,
            ]);
        }

        $d_points = UserPoint::where('year_month', YearMonth::now())->where('users_id', $order->users_distributors_id)->first();
        $d_points->personal_points -= $distributor_points;
        $d_points->accumulative_personal_points -= $distributor_points;
        if($d_points->personal_points <= 1e-2)
            $d_points->delete();
        else
            $d_points->save();

        $order->delete();
        return 'success';
    }

    /*
     * Добавление заказа в базу данных
     * POST API AJAX
     */
    public function create_order(Request $request)
    {
        $warehouses_id   = Auth::user()->warehouses->warehouse->id;
        $result = $this->data_checker($request);
        if($result->state === 'success')
        {
            $data = json_decode($request->input('data', []));
            $distributor = User::find($data->distributors_id);
            if($data->money_from_wallet > $distributor->wallet->money)
            {
                $result->{'distributor_from_wallet'} = number_format($data->money_from_wallet,   0);
                $result->distributor_money           = number_format($result->distributor_money, 0);
                $result->state = 'no-distributor-money';
                echo json_encode($result); exit();
            }

            if($data->money_from_wallet > $result->items_sum)
            {
                $result->{'distributor_from_wallet'} = number_format($data->money_from_wallet,   0);
                $result->distributor_money           = number_format($result->distributor_money, 0);
                $result->state = 'incorrect-distributor-money';
                echo json_encode($result); exit();
            }
            $sales_items = [];
            /*
             * Списываем товары со склада дистрибьютора
             * Создание заказа
             */
            $order = DistributorOrder::create([
                'users_distributors_id' => $distributor->id,
                'users_dealers_id' => Auth::user()->id,
                'warehouses_id' => $warehouses_id,
                'distributors_orders_status_id' => 3,
                'year_month' => YearMonth::now(),
                'from_wallet' => (double)$data->money_from_wallet,
            ]); $order = $order->fresh();
            $points_items = 0;
            foreach($data->items as $item)
            {
                if((int)$item->count_items == null || (int)$item->count_items <= 0)
                    continue;

                $item_db = Item::find($item->item_id);

                $dealer_warehouses_item = DealerWarehouseItem::where('warehouses_id', $warehouses_id)
                    ->where('items_id', $item_db->id)->first();

                if($dealer_warehouses_item == null || $dealer_warehouses_item->quantity-$item->count_items < 0)
                {
                    $order->delete();
                    $result->{'distributor_money'} = ($distributor->wallet != null) ? $distributor->wallet->money : 0;
                    $result->{'state'} = 'no-item-in-warehouses';
                    echo json_encode($result);
                    exit();
                }

                //Считаем стоимость АКЦИОННЫХ товаров
                if($item->promotion_check)
                {
                    DistributorOrderItem::create([
                        'distributors_orders_id' => $order->id,
                        'items_id' => $item_db->id,
                        'quantity' => $item->count_items,
                        'points' => 0,
                        'price' => $item->promotion_price,
                        'promotion' => true,
                    ]);
                }
                else //Стоимость товаров, где не стоит галочка АКЦИОННЫЙ
                {
                    DistributorOrderItem::create([
                        'distributors_orders_id' => $order->id,
                        'items_id' => $item_db->id,
                        'quantity' => $item->count_items,
                        'points' => $item_db->points,
                        'price' => $item_db->price,
                        'promotion' => false,
                    ]);
                    $points_items += $item_db->points*$item->count_items;
                }


                /*
                 * Списываем товары из базы данных
                 */
                $dealer_warehouses_item->quantity -= $item->count_items;
                if($dealer_warehouses_item->quantity == 0)
                    $dealer_warehouses_item->delete();
                else
                    $dealer_warehouses_item->save();

                /*
                 * Какие товары мы продали
                 */
                $sales_items[] = [
                    'name' => $item_db->name,
                    'quantity' => $item->count_items,
                    'promotion' => ($item->promotion_check == true) ? 1 : 0,
                    'price' => ($item->promotion_check == true) ? $item->promotion_price : $item_db->price,
                    'code' => $item_db->code,
                    'points' => $item_db->points,
                ];
            }
            if($data->money_from_wallet > 0)
            {
                $distributor_wallet = Wallet::where('users_id', $distributor->id)->first();
                $distributor_wallet->money -= $data->money_from_wallet;
                $distributor_wallet->save();

                WalletHistories::create([
                    'users_wallets_id' => $distributor_wallet->id,
                    'money' => ($data->money_from_wallet),
                    'operation_type' => 2,
                ]);
            }
            $dealer_money = $result->items_sum;
            $dealer_wallet = Wallet::where('users_id', Auth::user()->id)->first();
            $dealer_wallet->money -= $dealer_money;
            $dealer_wallet->save();

            WalletHistories::create([
                'users_wallets_id' => $dealer_wallet->id,
                'money' => ($dealer_money),
                'operation_type' => 2,
            ]);

            $distributor_points = UserPoint::where('users_id', $distributor->id)->where('year_month', YearMonth::now())->first();
            if($distributor_points == null)
            {
                UserPoint::create([
                    'users_id' => $distributor->id,
                    'year_month' => YearMonth::now(),
                    'personal_points' => $points_items,
                    'accumulative_personal_points' => UserPoint::where('users_id', $distributor->id)
                        ->sum('personal_points')+$points_items,

                ]);
            }
            else
            {
                $distributor_points->personal_points += $points_items;
                $distributor_points->accumulative_personal_points += $points_items;
                $distributor_points->save();
            }

            UserPointByDate::create([
                'year_month' => YearMonth::now(),
                'users_id' => $distributor->id,
                'personal_points' => $points_items,
            ]);

            $result->state = 'success';
            $result->{'money_from_distributor'} = number_format((double)$data->money_from_wallet, 0);
            $result->{'money_from_dealer'}      = number_format((double)$dealer_money, 0);
            $result->{'dealer_money'}           = number_format((double)$dealer_wallet->money, 0);
            $result->{'items'}                  = $sales_items;
            $result->{'personal_points'}        = $points_items;
            $result->{'distributor'}            = $distributor->full_name;
            $result->{'date'}                   = date('Y-m-d H:i:s', time());
            $result->{'order'}                  = $order->id;
            $result->items_sum                  = number_format($result->items_sum, 0);

            echo json_encode($result); exit();
        }
        else
        {
            echo json_encode($result);
            exit();
        }
    }

    /*
     * Проверка данных для создания заказа
     * POST API AJAX
     */
    public function prepare_data(Request $request)
    {
        $result = $this->data_checker($request);
        if($result->state == 'success' || $result->state == 'no-money')
        {
            $result->items_sum         = number_format($result->items_sum,    0);
            $result->dealer_money      = number_format($result->dealer_money, 0);
        }

        echo json_encode($result);
        exit();
    }

    /*
     * Проверка данных для создания заказа
     */
    public function data_checker(Request $request)
    {
        //Возращаемые значения
        $result          = new \stdClass();
        $warehouses_id   = Auth::user()->warehouses->warehouse->id;
        $data            = json_decode($request->input('data', ''));

        if(!isset($data->distributors_id)) {
            $result->{'state'} = 'distributor-not-founded';
            return $result;
        }

        $distributors_id = $data->distributors_id;
        $items           = $data->items;

        $items_sum    = 0;
        $count_items  = 0;
        $points_items = 0;
        $distributor  = User::find($distributors_id);


        //Проверяем роль и статус дистрибьютора
        if($distributor == null || $distributor->roles_id != 2 || !$distributor->is_active)
        {
            $result->{'state'} = 'distributor-not-founded';
            return $result;
        }
        //Если дистрибьютор не находится на складе дилера
        if($distributor->warehouses->warehouse->id != $warehouses_id)
        {
            $result->{'state'} = 'distributor-not-work-on-your-warehouses';
            return $result;
        }

        $db_wallet = $distributor->wallet;
        if($distributor->wallet == null)
            $db_wallet  = Wallet::create([
                'users_id' => $distributor->id,
                'money'    => 0.0,
            ]);

        //Перебираем все товары в заказе
        foreach ($items as $item)
        {
            if((int)$item->count_items == null || (int)$item->count_items <= 0)
                continue;

            $item_db = Item::find($item->item_id);
            //Считаем стоимость АКЦИОННЫХ товаров
            if($item->promotion_check)
            {
                if($item->promotion_price <= 0)
                {
                    $result->{'state'} = 'error-item-price';
                    return $result;
                }
                //Считаем стоимость акционного товара
                $items_sum += $item->promotion_price*$item->count_items;
            }
            else //Стоимость товаров, где не стоит галочка АКЦИОННЫЙ
            {
                if($item_db == null)
                {
                    $result->{'state'} = 'error-find-item';
                    return $result;
                }
                //Считаем стоимость товаров из БД
                $items_sum += $item_db->price*$item->count_items;
            }
            //Баллы за все товары
            $points_items += $item_db->points*$item->count_items;
            //Количество товаров в заказе
            $count_items += $item->count_items;

            $dealer_warehouses_item = DealerWarehouseItem::where('warehouses_id', $warehouses_id)
                ->where('items_id', $item_db->id)->first();
            if($dealer_warehouses_item == null || $dealer_warehouses_item->quantity < $item->count_items)
            {
                $wallet_money = Auth::user()->wallet->money;

                $result->{'items_sum'}         = $items_sum;
                $result->{'dealer_money'}      = $wallet_money;
                $result->{'distributor_money'} = ($distributor->wallet != null) ? $distributor->wallet->money : 0;
                $result->{'count_items'}       = $count_items;
                $result->{'items_points'}      = $points_items;
                $result->{'state'} = 'no-item-in-warehouses';
                return $result;
            }
        }
        /*
         */
        //Деньги дилера
        $wallet_money = Auth::user()->wallet->money;

        $result->{'items_sum'}         = $items_sum;
        $result->{'dealer_money'}      = $wallet_money;
        $result->{'distributor_money'} = ($distributor->wallet != null) ? $distributor->wallet->money : 0;
        $result->{'count_items'}       = $count_items;
        $result->{'items_points'}      = $points_items;
        $result->{'distributor_name'}  = $distributor->full_name;

        $db_wallet = $db_wallet->fresh();
        if($db_wallet == null)
        {
            $result->{'state'} = 'no-money';
            return $result;
        }

        if($items_sum > ($wallet_money + $db_wallet->money))
        {
            $result->{'state'} = 'no-money';
            return $result;
        }
        $result->{'state'} = 'success';
        return $result;
    }

    /*
     * Все заказы дилера
     * API ajax DataTables
     */
    public function all_orders()
    {
        $transactions = DistributorOrder::join('warehouses',
            'distributors_orders.warehouses_id', '=', 'warehouses.id')
            ->join('users', 'users.id', '=', 'distributors_orders.users_distributors_id')
            ->where('distributors_orders.warehouses_id', \Auth::user()->warehouses->warehouse->id)
            ->select(['warehouses.name', 'distributors_orders.*', 'users.full_name']);

        return Datatables::of($transactions)
            ->addColumn('action', function ($transaction)
            {
                return '<a href="'.route('dealer_orders_show_detail_page', ['id' => $transaction->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-eye"></i> Подробнее</a>';
            })
            ->addColumn('details_url', function($transaction) {
                return route('dealer_api_orders_detail', $transaction->id);
            })
            ->addColumn('sum', function ($transaction)
            {
                if(!$transaction->custom_moved)
                    return number_format(DistributorOrderItem::where('distributors_orders_id', $transaction->id)
                        ->sum(\DB::raw('price * quantity')), 0).' сум';
                else
                    return '*'.number_format(DistributorOrderItem::where('distributors_orders_id', $transaction->id)
                            ->sum(\DB::raw('price * quantity')), 0).' сум';
            })
            ->addColumn('points', function ($transaction)
            {
                return DistributorOrderItem::where('distributors_orders_id', $transaction->id)
                    ->sum(DB::raw('quantity*points'));
            })
            ->addColumn('quantity', function ($transaction)
            {
                return number_format(DistributorOrderItem::where('distributors_orders_id', $transaction->id)
                    ->sum('quantity'), 0);
            })
            ->addColumn('distributors_orders_status_id', function ($transaction)
            {
                return $transaction->status->name;
            })
            ->addColumn('created_at', function ($transaction)
            {
                return mb_substr($transaction->created_at, 0, 10);
            })
            ->make(true);
    }

    public function move_order($id)
    {
        if(Auth::user()->roles_id != 1)
            return 'error';
        $order = DistributorOrder::find($id);
        #$salary_calculate = SalaryCalculate::where('year_month', YearMonth::previous())->first();
        $salary_calculate = null;
        if(($salary_calculate == null || $salary_calculate->calculate == false) && $order != null && $order->year_month == YearMonth::now())
        {
            $points = 0;
            foreach ($order->items as $order_item)
                $points += $order_item->points*$order_item->quantity;
            $distributor = $order->distributor;
            if($distributor == null)
                return 'error';

            $user_point = UserPoint::where('year_month', YearMonth::now())->where('users_id', $distributor->id)->first();
            if($user_point == null || $user_point->personal_points < $points && $points == 0)
            {
                if($user_point == null)
                {
                    return 'success';
                }
                return 'error';
            }

            $user_point->personal_points -= $points; $delta = 0; $old_accumulative_pp = 0;
            if($user_point->personal_points < 1e-2)
            {
                $old_accumulative_pp = $user_point->accumulative_personal_points;
                $user_point->delete();
            }
            else
            {
                $user_point->save();
                $delta = $user_point->personal_points;
                $old_accumulative_pp = $user_point->accumulative_personal_points;
            }

            $new_points = UserPoint::where('year_month', YearMonth::previous())->where('users_id', $distributor->id)->first();
            if($new_points != null)
            {
                $new_points->personal_points += $points;
                $new_points->accumulative_personal_points = $old_accumulative_pp - $delta;
                $new_points->save();
            }
            else
                UserPoint::create([
                    'users_id' => $distributor->id,
                    'year_month' => YearMonth::previous(),
                    'personal_points' => $points,
                    'accumulative_personal_points' => $old_accumulative_pp - $delta,
                ]);
            $order->year_month = YearMonth::previous(); $order->save();

            return 'success';
        }
        return 'error';
    }

    /*
     * Товары заказа
     * API ajax DataTables Detail
     */
    public function detail_order($id = null)
    {
        $transaction = DistributorOrderItem::join('items',
            'items.id', '=', 'distributors_orders_items.items_id')
            ->where('distributors_orders_items.distributors_orders_id', $id)
            ->select(['items.name', 'items.code', 'distributors_orders_items.*']);
        return Datatables::of($transaction)
            ->addColumn('promotion', function ($transaction)
            {
                if($transaction->promotion)
                    return 'Да';
                return 'Нет';
            })
            ->make(true);
    }
}
