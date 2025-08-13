<?php

namespace App\Http\Controllers\Distributor;

use App\Facades\YearMonth;
use App\Models\Base\Region;
use App\Models\Distributors\DistributorOrder;
use App\Models\Distributors\DistributorOrderItem;
use App\Models\UserPoint;
use App\Models\UserStateHistories;
use App\Models\UserTitle;
use App\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Yajra\DataTables\Facades\DataTables;

class IndexController extends Controller
{
    public function show()
    {
        $user = \Auth::user();
        if ($user == null)
            return abort(404);

        $year_month_page = date('Y') * 100 + (int)date('m');
        $personal_points = [];
        $items_sold = [];
        $states_histories = [];
        $items_money = 0;
        if ($user->roles_id == 2) {
            $points = UserPoint::where('users_id', $user->id)->orderBy('year_month')->groupBy('year_month')->selectRaw('sum(personal_points) as sum, year_month')
                ->pluck('sum', 'year_month');

            foreach ($points as $year_month => $point) {
                $personal_points[] = [
                    'year_month' => $year_month,
                    'points' => $point,
                ];
            }

            $states = UserStateHistories::where('users_id', $user->id)->orderBy('year_month')->where('year_month', '!=', YearMonth::now())->get();
            foreach ($states as $state)
            {
                $states_histories[] = [
                    'year_month' => $state->year_month,
                    'num' => $state->users_titles_id,
                    'data' => [
                        'date' => mb_substr($state->year_month, 0, 4).'-'.mb_substr($state->year_month, 4),
                        'so' =>$state->structure_points,
                        'go' =>$state->group_points,
                        'title' => UserTitle::find($state->users_titles_id)->name,
                        'lo' => $state->personal_points,
                        'bonus' => $state->personal_bonus+$state->step_bonus+$state->level_bonus+$state->director_bonus,
                    ],
                ];
            }
        }

        return view('distributors.index', [
            'page_title' => 'Личный кабинет',
            'page_name' => 'Дистрибьютор ' . $user->full_name,
            'user' => $user,
            'year_month' => $year_month_page,
            'personal_points' => $personal_points,
            'items_sold' => $items_sold,
            'states_histories' => $states_histories,
            'items_money' => $items_money,
        ]);
    }

    public function settings()
    {
        return view('distributors.setting', [
            'page_title' => 'Личный кабинет',
            'page_name' => 'Редактирование вашего профиля',
            'regions' => Region::get(),
            'user' => \Auth::user(),
        ]);
    }

    public function change_data(Request $request)
    {
        $rules = [
            'address'   => 'required',
            'phone'     => 'required',
            'passport_serial' => 'required',
            'regions_id' => 'required|numeric',
            'birth_date' => 'required',
        ];

        $this->validate($request, $rules);

        $phone              = trim($request->input('phone'));
        $address            = trim($request->input('address'));
        $birth_date         = trim($request->input('birth_date'));
        $passport_serial    = trim($request->input('passport_serial'));
        $password           = trim($request->input('password', -1));
        $user = \Auth::user();

        if($user == null)
        {
            $request->session()->flash('status', 'error');
            $request->session()->flash('message', 'Ошибка. Попробуйте позже');

            return back()->withInput();
        }

        /*
         * Check unique phone. login and passport_serial
         */
        if(User::where('phone', $phone)->where('id', '!=', $user->id)->count() != 0)
        {
            $request->session()->flash('status', 'error');
            $request->session()->flash('message', 'Такой телефон уже существует в системе');

            return back()->withInput();
        }

        if(User::where('passport_serial', $passport_serial)->where('id', '!=', $user->id)->count() != 0)
        {
            $request->session()->flash('status', 'error');
            $request->session()->flash('message', 'Такой паспорт уже существует в системе');

            return back()->withInput();
        }
        $regions_id = $request->input('regions_id', -1);


        if(Region::find($regions_id) == null)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Неправильно указан регион пользователя');

            return back()->withInput();
        }

        if($password != -1)
            $user->password = \Hash::make($password); //

        $user->regions_id = $regions_id;
        if(trim($user->phone) != trim($phone) && $phone != null && mb_strlen($phone) > 5)
            $user->phone = $phone;
        $user->address = $address;
        if($user->passport_serial != $passport_serial && $passport_serial != null)
            $user->passport_serial = $passport_serial; //

        $user->birth_date = date('Y-m-d',strtotime($birth_date)); //

        $user->save();
        $request->session()->flash('status' , 'success');
        $request->session()->flash('message', 'Ваши данные успешно изменёны');

        return back();
    }

    public function purchases_show()
    {
        $user = \Auth::user();
        $orders_now = DistributorOrder::where('year_month', YearMonth::now())
            ->where('users_distributors_id', $user->id)
            ->count();
        $orders_previous = DistributorOrder::where('year_month', YearMonth::previous())
            ->where('users_distributors_id', $user->id)
            ->count();

        $orders = [];
        $orders_items = [];
        foreach (YearMonth::dates_range(8, 0, 1) as $year_month)
        {
            $orders[] = [
                'count' => DistributorOrder::where('year_month', $year_month)
                    ->where('users_distributors_id', $user->id)
                    ->count(),
                'year_month' => $year_month,
            ];

            $orders_items[] = [
                'count' => DistributorOrder::join('distributors_orders_items',
                    'distributors_orders_items.distributors_orders_id', 'distributors_orders.id')
                    ->where('distributors_orders.year_month', $year_month)
                    ->where('distributors_orders.users_distributors_id', $user->id)
                    ->sum('distributors_orders_items.quantity'),
                'year_month' => $year_month,
            ];
        }
        return view('distributors.orders', [
            'page_title' => 'Панель управления',
            'page_name' => 'Все покупки дистрибьютора '.$user->full_name,
            'orders_now' => $orders_now,
            'orders_previous' => $orders_previous,
            'orders' => $orders,
            'orders_items' => $orders_items,
        ]);
    }

    public function transactions()
    {
        $transactions = DistributorOrder::join('warehouses',
            'distributors_orders.warehouses_id', '=', 'warehouses.id')
            ->join('users', 'users.id', '=', 'distributors_orders.users_distributors_id')
            ->where('distributors_orders.users_distributors_id', \Auth::user()->id)
            ->select(['warehouses.name', 'distributors_orders.*', 'users.full_name']);

        return Datatables::of($transactions)
            ->addColumn('action', function ($transaction)
            {
                return '<a href="'.route('distributor_purchases_detail_page', ['id' => $transaction->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-eye"></i> Подробнее</a>';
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
                    ->sum(\DB::raw('quantity*points'));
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

    public function purchases_detail($id = null)
    {
        $order = DistributorOrder::find($id);
        if($order == null || $order->users_distributors_id != \Auth::user()->id)
            return abort(404);

        $quantity_items = DistributorOrderItem::where('distributors_orders_id', $order->id)
            ->sum('quantity');
        $money_items    = DistributorOrderItem::where('distributors_orders_id', $order->id)
            ->sum(DB::raw('quantity*price'));
        $points_items   = DistributorOrderItem::where('distributors_orders_id', $order->id)
            ->sum(DB::raw('quantity*points'));


        return view('dealers.detail_order', [
            'page_title' => 'Панель управления',
            'page_name' => 'Детализация вашего заказа',
            'order' => $order,
            'quantity_items' => $quantity_items,
            'order_money' => $money_items,
            'points_items' => $points_items,
        ]);
    }
}
