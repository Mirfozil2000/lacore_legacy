<?php

namespace App\Http\Controllers\Admin;

use App\Facades\YearMonth;
use App\Models\Base\Region;
use App\Models\Base\Role;
use App\Models\Dealers\DealerWarehouseItem;
use App\Models\Distributors\DistributorOrder;
use App\Models\Distributors\UserDistributor;
use App\Models\Logs\UserParentHistory;
use App\Models\UserDealer;
use App\Models\UserPoint;
use App\Models\UserStateHistories;
use App\Models\UserTitle;
use App\Models\Wallet;
use App\Models\Warehouses\Warehouse;
use App\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\Distributors\DistributorOrderItem;
use Illuminate\Support\Facades\Auth;
use Yajra\DataTables\Facades\DataTables;
use DB;

class UserController extends Controller
{
    public function show($id = null)
    {
        $user = User::find($id);
        if ($user == null)
            return abort(404);

        //Переадресация для дилеров (если заходят на страницу дистрибьютеров, которые не работают у них)
        if(Auth::user()->roles_id == 3 || Auth::user()->roles_id == 5)
        {
            if($user->warehouses->warehouse->id != Auth::user()->warehouses->warehouse->id)
            {
                return redirect()->back();
            }
        }

        $year_month_page = date('Y') * 100 + (int)date('m');
        $personal_points = [];
        $items_sold = [];
        $states_histories = [];
        $items_money = 0;
        if ($user->roles_id == 2) {
            $points = UserPoint::where('users_id', $id)->orderBy('year_month')->groupBy('year_month')->selectRaw('sum(personal_points) as sum, year_month')
                ->pluck('sum', 'year_month');

            foreach ($points as $year_month => $point) {
                $personal_points[] = [
                    'year_month' => $year_month,
                    'points' => $point,
                ];
            }

            $states = UserStateHistories::where('users_id', $id)->orderBy('year_month')->where('year_month', '!=', YearMonth::now())->get();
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
        } elseif ($user->roles_id >= 3) {
            foreach (YearMonth::dates_range(38, 0, 1) as $year_month) {
                $count_items_from_main_warehouse = DistributorOrderItem::join('distributors_orders',
                    'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
                    ->where('year_month', $year_month)->where('users_dealers_id', $user->id)
                    ->sum('distributors_orders_items.quantity');
                if($count_items_from_main_warehouse == 0)
                    continue;
                $items_sold[] = [
                    'year_month' => $year_month,
                    'count' => $count_items_from_main_warehouse,
                ];
            }
            $warehouses_id = $user->warehouses;
            if($warehouses_id != null)
                $warehouses_id = $warehouses_id->warehouse->id;
            else
                $warehouses_id = -1;
            $items_money = DealerWarehouseItem::join('items',
                'items.id', '=', 'dealers_warehouses_items.items_id')
                ->where('warehouses_id', $warehouses_id)
                ->sum(DB::raw('dealers_warehouses_items.quantity * items.price'));
        }


        return view('admin.user', [
            'page_title' => 'Панель управления',
            'page_name' => 'Пользователь ' . $user->full_name,
            'user' => $user,
            'year_month' => $year_month_page,
            'personal_points' => $personal_points,
            'items_sold' => $items_sold,
            'states_histories' => $states_histories,
            'items_money' => $items_money,
        ]);
    }

    /*
     * GET users add form
     */
    public function add()
    {
        return view('admin.users_add', [
            'page_title' => 'Панель управления',
            'page_name' => 'Создание нового пользователя',
            'regions' => Region::get(),
            'roles' => Role::where('id', '!=', 4)->get(),
            'warehouses' => Warehouse::where('main_warehouses', false)->orderBy('name')->get(),
        ]);
    }


    /*
     *
     */
    public function deactivate($id = null)
    {
        $user = User::find($id);
        if($user == null || Auth::user()->roles_id != 1 || $user->roles_id != 2)
            return 'error';

        if($user->is_active)
            $user->is_active = false;
        else
            $user->is_active = true;
        $user->save();

        return 'success';
    }


    public function edit($id = null)
    {
        $user = User::find($id);
        if($user == null)
            return abort(404);

        return view('admin.users_edit', [
            'page_title' => 'Панель управления',
            'page_name' => 'Редактирование пользователя '.$user->full_name,
            'regions' => Region::get(),
            'roles' => Role::where('id', '!=', 4)->get(),
            'warehouses' => Warehouse::where('main_warehouses', false)->orderBy('name')->get(),
            'user' => $user,
        ]);
    }

    public function put(Request $request)
    {
        $rules = [
            'full_name' => 'required',
            'address'   => 'required',
            'phone'     => 'required|unique:users|min:12|max:18',
            'login'     => 'required|unique:users|min:12',
            'passport_serial' => 'required|unique:users|min:9',
            'password' => 'required|min:6',
            'regions_id' => 'required|numeric',
            'birth_date' => 'required',
            'roles_id' => 'required',
        ];

        $this->validate($request, $rules);
        $roles_id = $request->input('roles_id', -1);
        $regions_id = $request->input('regions_id', -1);
        $parent_id = $request->input('parent_id', -1);
        $warehouses_id = $request->input('distributors_warehouses_id', -1);
        $dealer_warehouses_id = $request->input('dealer_warehouses_id', -1);

        if($roles_id != 1 && $roles_id != 2 && $roles_id != 3 && $roles_id != 5)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Неправильно указана роль пользователя');

            return back()->withInput();
        }
        if(Region::find($regions_id) == null)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Неправильно указан регион пользователя');

            return back()->withInput();
        }

        if($roles_id == 2) {
            $user = User::find($parent_id);
            if ($user == null) {
                $request->session()->flash('status', 'error');
                $request->session()->flash('message', 'Вы не выбрали родителя дистрибьютора');

                return back()->withInput();
            }

            if ($user->roles_id != 2 && Auth::user()->roles_id != 1)
            {
                $request->session()->flash('status' , 'error');
                $request->session()->flash('message', 'Вы не выбрали родителя дистрибьютора');

                return back()->withInput();
            }

            $warehouses = Warehouse::find($warehouses_id);
            if($warehouses == null)
            {
                $request->session()->flash('status', 'error');
                $request->session()->flash('message', 'Не выбран склад, к которому будет привязан дистрибьютор');

                return back()->withInput();
            }

            if($warehouses->main_warehouse)
            {
                $request->session()->flash('status', 'error');
                $request->session()->flash('message', 'Нельзя привязать дистрибьютора к основному складу');

                return back()->withInput();
            }
        }
        elseif($roles_id == 3 || $roles_id == 5)
        {
            $warehouses = Warehouse::find($dealer_warehouses_id);
            if($warehouses == null)
            {
                $request->session()->flash('status', 'error');
                $request->session()->flash('message', 'Не выбран склад, к которому будет привязан дилер');

                return back()->withInput();
            }

            if($warehouses->main_warehouse)
            {
                $request->session()->flash('status', 'error');
                $request->session()->flash('message', 'Нельзя привязать дилера к основному складу');

                return back()->withInput();
            }
        }
        /*
         * Прошли проверки на роли + регион + фишки ролей разных
         */
        $full_name = trim($request->input('full_name')); $phone = trim($request->input('phone'));
        $address   = trim($request->input('address'));   $birth_date = trim($request->input('birth_date'));
        $passport_serial = trim($request->input('passport_serial'));
        $password = trim($request->input('password')); $login = trim($request->input('login'));

        $registration_user = new User();
        $registration_user->full_name = $full_name;
        $registration_user->address = $address;
        $registration_user->passport_serial = $passport_serial;
        $registration_user->password = \Hash::make($password);
        $registration_user->login = $login;
        $registration_user->birth_date = date('Y-m-d',strtotime($birth_date));
        $registration_user->phone = $phone;
        $registration_user->regions_id = $regions_id;
        $registration_user->roles_id = $roles_id;
        $registration_user->has_children = false;

        $registration_user->last_titles_year_month = 0;
        $registration_user->max_titles = 1;
        $registration_user->last_titles = 1;

        if($roles_id == 2)
        {
            $registration_user->is_dealer = false;
            $registration_user->parent_id = $parent_id;
            $registration_user->is_active = true;

        }
        else if($roles_id == 3 || $roles_id == 5)
        {
            $registration_user->is_dealer = true;
            $registration_user->parent_id = 0;
            $registration_user->is_active = true;
        }
        $registration_user->save();

        $registration_user = $registration_user->fresh();
        if($registration_user->roles_id == 3 || $registration_user->roles_id == 5)
        {
            UserDealer::create([
                'users_id' => $registration_user->id,
                'warehouses_id' => $dealer_warehouses_id,
                'main_warehouses' => false,
                'main_warehouses_id' => Warehouse::where('main_warehouses', true)->first()->id,
            ]);
            Wallet::create([
                'money' => 0,
                'users_id' => $registration_user->id,
            ]);
        }

        if($registration_user->roles_id == 2)
        {
            UserDistributor::create([
                'users_id' => $registration_user->id,
                'warehouses_id' => $warehouses_id,
            ]);
            Wallet::create([
                'money' => 0,
                'users_id' => $registration_user->id,
            ]);
        }

        $request->session()->flash('status' , 'success');
        $request->session()->flash('message', 'Пользователь '.$full_name.' успешно добавлен');

        return redirect()->back();
    }

    public function update(Request $request)
    {
        $rules = [
            'full_name' => 'required',
            'address'   => 'required',
            'phone'     => 'required|min:10',
            #'login'     => 'required|unique:users',
            'passport_serial' => 'required|min:9|max:12',
            'phone'     => 'required',
            'login'     => 'required',
            'passport_serial' => 'required',
            'regions_id' => 'required|numeric',
            'birth_date' => 'required',
        ];

        $this->validate($request, $rules);

        $full_name          = trim($request->input('full_name'));
        $phone              = trim($request->input('phone'));
        $address            = trim($request->input('address'));
        $birth_date         = trim($request->input('birth_date'));
        $passport_serial    = trim($request->input('passport_serial'));
        $password           = trim($request->input('password', -1));
        $login              = trim($request->input('login'));
        $users_id           = (int)$request->input('users_id', 0);


        $user = User::where('id', $users_id)->first();

        if($user == null)
        {
            $request->session()->flash('status', 'error');
            $request->session()->flash('message', 'Пользователь не найден');

            return back()->withInput();
        }

        /*
         * Check unique phone. login and passport_serial
         */
        if(User::where('phone', $phone)->where('id', '!=', $user->id)->count() != 0)
        {
            $request->session()->flash('status', 'error');
            $request->session()->flash('message', 'Телефон должен быть уникальным');

            return back()->withInput();
        }
        if(User::where('login', $login)->where('id', '!=', $user->id)->count() != 0)
        {
            $request->session()->flash('status', 'error');
            $request->session()->flash('message', 'Логин должен быть уникальным');

            return back()->withInput();
        }
        if(User::where('passport_serial', $passport_serial)->where('id', '!=', $user->id)->count() != 0)
        {
            $request->session()->flash('status', 'error');
            $request->session()->flash('message', 'Паспорт должен быть уникальным');

            return back()->withInput();
        }
        $regions_id = $request->input('regions_id', -1);
        $parent_id = $request->input('parent_id', -1);
        $warehouses_id = $request->input('distributors_warehouses_id', -1);
        $dealer_warehouses_id = $request->input('dealer_warehouses_id', -1);

        if($user->roles_id == 2)
        {
            $user_parent = User::find($parent_id);
            if ($user_parent == null) {
                $request->session()->flash('status', 'error');
                $request->session()->flash('message', 'Вы не выбрали родителя дистрибьютора');

                return back()->withInput();
            }

            if ($user_parent->roles_id != 2 && Auth::user()->roles_id != 1)
            {
                $request->session()->flash('status' , 'error');
                $request->session()->flash('message', 'Вы не выбрали родителя дистрибьютора');

                return back()->withInput();
            }

            $warehouses = Warehouse::find($warehouses_id);
            if($warehouses == null)
            {
                $request->session()->flash('status', 'error');
                $request->session()->flash('message', 'Не выбран склад, к которому будет привязан дистрибьютор');

                return back()->withInput();
            }

            if($warehouses->main_warehouse)
            {
                $request->session()->flash('status', 'error');
                $request->session()->flash('message', 'Нельзя привязать дистрибьютора к основному складу');

                return back()->withInput();
            }
        }
        elseif($user->roles_id == 3 || $user->roles_id == 5)
        {
            $warehouses = Warehouse::find($dealer_warehouses_id);
            if($warehouses == null)
            {
                $request->session()->flash('status', 'error');
                $request->session()->flash('message', 'Не выбран склад, к которому будет привязан дилер');

                return back()->withInput();
            }

            if($warehouses->main_warehouse)
            {
                $request->session()->flash('status', 'error');
                $request->session()->flash('message', 'Нельзя привязать дилера к основному складу');

                return back()->withInput();
            }
        }

        if(Region::find($regions_id) == null)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Неправильно указан регион пользователя');

            return back()->withInput();
        }

        if($password != -1)
            $user->password = \Hash::make($password); //

        $user->regions_id = $regions_id; //
        $user->full_name = $full_name; //
        if(trim($user->phone) != trim($phone) && $phone != null && mb_strlen($phone) > 5)
            $user->phone = $phone; //
        $user->address = $address; //
        if($user->passport_serial != $passport_serial && $passport_serial != null)
            $user->passport_serial = $passport_serial; //
        if($user->parent_id != $parent_id)
        {
            UserParentHistory::create([
                'who_change_id' => \Auth::user()->id,
                'users_id'      => $user->id,
                'old_parent_id' => $user->parent_id,
                'new_parent_id' => $parent_id,
                'ip' => YearMonth::getRealIpAddress(),
                'browser' => $_SERVER['HTTP_USER_AGENT'],
            ]);
        }

        $user->parent_id = $parent_id; //
        $user->birth_date = date('Y-m-d',strtotime($birth_date)); //
        if($user->login != $login)
            $user->login = $login; //


        if($user->roles_id == 2)
        {
            if(UserDistributor::where('users_id', $user->id)->count() != 0)
            {
                $distributor = UserDistributor::where('users_id', $user->id)->first();
                $distributor->delete();
            }
            UserDistributor::create([
                'users_id' => $user->id,
                'warehouses_id' => $warehouses_id,
            ]);
        }
        if($user->roles_id == 3 || $user->roles_id == 5)
        {
            if($dealer_warehouses_id != -1)
            {
                if(UserDealer::where('users_id', $user->id)->count() != 0)
                {
                    $dealers = UserDealer::where('users_id', $user->id)->get();
                    foreach ($dealers as $dealer)
                        $dealer->delete();
                }
                UserDealer::create([
                    'users_id' => $user->id,
                    'warehouses_id' => $dealer_warehouses_id,
                    'main_warehouses' => false,
                    'main_warehouses_id' => Warehouse::where('main_warehouses', true)->first()->id,
                ]);
            }
        }

        $user->save();
        $request->session()->flash('status' , 'success');
        $request->session()->flash('message', 'Пользователь '.$user->full_name.' успешно изменён');

        return back();
    }

    public function distributors_orders($id)
    {
        if(Auth::user()->roles_id == 2 && Auth::user()->id != $id)
            exit();
        if(Auth::user()->roles_id == 3 || Auth::user()->roles_id == 5)
        {
            $user = User::find($id);
            if($user != null)
            {
                if($user->warehouses->warehouse != null)
                {
                    if(Auth::user()->warehouses->warehouse->id != $user->warehouses->warehouse->id)
                        exit();
                }
            }
        }

        $query = DistributorOrder::where('users_distributors_id', $id)->select();

        return Datatables::of($query)
            ->addColumn('warehouses', function (DistributorOrder $order) {
                if($order->dealer->warehouses != null)
                    return $order->dealer->warehouses->warehouse->name;
                return 'Отсутствует';
            })
            ->addColumn('quantity', function (DistributorOrder $order) {
                return $order->quantity();
            })
            ->addColumn('points', function (DistributorOrder $order) {
                return DistributorOrderItem::where('distributors_orders_id', $order->id)->sum(DB::raw('quantity*points'));
            })
            ->addColumn('details_url', function(DistributorOrder $order) {
                return route('admin_api_distributors_orders_details', $order->id);
            })
            ->make(true);
    }

    public function distributors_orders_details($id)
    {
        if(Auth::user()->roles_id == 2 && Auth::user()->id != $id)
            exit();
        $query = DistributorOrderItem::where('distributors_orders_id', $id)->select();
        return Datatables::of($query)
            ->addColumn('name', function (DistributorOrderItem $item) {
                return $item->item->name;
            })
            ->addColumn('promotion', function (DistributorOrderItem $item) {
                if($item->promotion == false)
                    return 'Нет';
                return 'Да';
            })
            ->addColumn('code', function (DistributorOrderItem $item) {
                return $item->item->code;
            })
            ->make(true);
    }


    public function distributors(Request $request, $mode = null)
    {
        $name = trim($request->input('name', ''));
        if($mode != null)
        {
            if(\Auth::user()->warehouses->warehouse->id != $mode)
                exit();
        }

        if(is_numeric($name))
        {
            $users = [];
            if(Auth::user()->roles_id == 1)
                if($mode == null)
                    $users = User::where('id', 'LIKE', $name.'%')->limit(10)->get();
                else
                    $users = User::join('users_distributors',
                        'users.id', '=', 'users_distributors.users_id')
                        ->where('users_distributors.warehouses_id', $mode)
                        ->where('users.is_active', true)
                        ->where('users.id', 'LIKE', $name.'%')
                        ->limit(10)
                        ->select(['users.*'])
                        ->get();
            else
                if($mode == null)
                    $users = User::where('roles_id', 2)->where('id', 'LIKE', $name.'%')->limit(10)->get();
                else
                    $users = User::join('users_distributors',
                        'users.id', '=', 'users_distributors.users_id')
                        ->where('users_distributors.warehouses_id', $mode)
                        ->where('users.is_active', true)
                        ->where('users.roles_id', 2)
                        ->where('users.id', 'LIKE', $name.'%')
                        ->limit(10)
                        ->select(['users.*'])
                        ->get();


            $answer = '<ul class="ajax_search_list">';
            foreach ($users as $user)
            {
                $answer .= '<li class="distributors_name_li" data-id="'.$user->id.'">ID:'.$user->id.'  '.$user->full_name.'</li>';
            }
            $answer .= '</ul>';

            echo $answer;
            exit();
        }

        if(mb_strlen($name) >= 1)
        {
            $users = [];
            if(Auth::user()->roles_id == 1)
                if($mode == null)
                    $users = User::where('full_name', 'LIKE', '%'.$name.'%')->limit(10)->get();
                else
                    $users = User::join('users_distributors',
                        'users.id', '=', 'users_distributors.users_id')
                        ->where('users_distributors.warehouses_id', $mode)
                        ->where('users.is_active', true)
                        ->where('users.full_name', 'LIKE', '%'.$name.'%')
                        ->limit(10)
                        ->select(['users.*'])
                        ->get();
            else
                if($mode == null)
                    $users = User::where('roles_id', 2)->where('full_name', 'LIKE', '%'.$name.'%')->limit(10)->get();
                else
                    $users = User::join('users_distributors',
                        'users.id', '=', 'users_distributors.users_id')
                        ->where('users_distributors.warehouses_id', $mode)
                        ->where('users.is_active', true)
                        ->where('users.roles_id', 2)
                        ->where('users.full_name', 'LIKE', '%'.$name.'%')
                        ->limit(10)
                        ->select(['users.*'])
                        ->get();

            $answer = '<ul class="ajax_search_list">';
            foreach ($users as $user)
            {
                $answer .= '<li class="distributors_name_li" data-id="'.$user->id.'">ID:'.$user->id.'  '.$user->full_name.'</li>';
            }
            $answer .= '</ul>';

            echo $answer;
            exit();
        }
        echo ' ';
    }
}
