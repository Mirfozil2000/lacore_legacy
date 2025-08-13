<?php

namespace App\Http\Controllers\Dealer;

use App\Http\Middleware\Admin;
use App\Models\Base\Region;
use App\Models\Distributors\DistributorOrderItem;
use App\Models\UserPoint;
use App\Models\UserTitle;
use App\Models\Wallet;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\User;
use App\Models\UserStateHistories;
use App\Facades\YearMonth;
use Yajra\DataTables\DataTables;
use App\Models\Warehouses\Warehouse;
use App\Models\Distributors\UserDistributor;

class DistributorController extends Controller
{
    public $day_count = [
        1 => 31,
        2 => 28,
        3 => 31,
        4 => 30,
        5 => 31,
        6 => 30,
        7 => 31,
        8 => 31,
        9 => 30,
        10 => 31,
        11 => 30,
        12 => 31,
    ];

    /*
     * Страница с дистрибьюторами дилера
     * HTML
     */
    public function show()
    {
        $registration = [];
        $personal_points = []; $warehouese_id = \Auth::user()->warehouses->warehouse->id;

        foreach (YearMonth::dates_range(10, 0, 1) as $year_month)
        {

            $d_count = DistributorOrderItem::join('distributors_orders',
                'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
                ->where('distributors_orders.year_month', $year_month)
                ->where('distributors_orders.warehouses_id', $warehouese_id)
                ->count();
            if($d_count == 0)
                continue;

            $count = User::join('users_distributors',
                'users.id', '=', 'users_distributors.users_id')
                ->where('users_distributors.warehouses_id', $warehouese_id)
                ->whereBetween('users.created_at', [
                    mb_substr($year_month, 0, 4).'-'.mb_substr($year_month, 4).'-01 00:00:00',
                    mb_substr($year_month, 0, 4).'-'.mb_substr($year_month, 4).'-'.$this->day_count[(int)mb_substr($year_month, 4)].' 23:59:59',
                ])->count();

            $points = DistributorOrderItem::join('distributors_orders',
                'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
                ->where('distributors_orders.year_month', $year_month)
                ->where('distributors_orders.warehouses_id', $warehouese_id)
                ->sum(\DB::raw('distributors_orders_items.quantity*distributors_orders_items.points'));


            $personal_points[] = [
                'year_month' => $year_month,
                'personal_points' => $points,
            ];
            $registration[] = [
                'year_month' => $year_month,
                'count' => $count,
            ];
        }


        return view('dealers.distributors', [
            'page_title' => 'Панель управления',
            'page_name' => 'Дистрибьюторы склада '.\Auth::user()->warehouses->warehouse->name,
            'personal_points' => $personal_points,
            'registrations' => $registration,
        ]);
    }

    /*
     * Страница с добавлением дистрибьютора на склад дилера
     * HTML
     */
    public function show_add_form()
    {
        return view('dealers.users_add', [
            'page_title' => 'Панель управления',
            'page_name' => 'Создание нового дистрибьютора',
            'regions' => Region::get(),
            'warehouses' => \Auth::user()->warehouses->warehouse,
        ]);
    }

    /*
     * Добавление дистрибьютора в систему (и автоматически привязка к складу)
     * POST
     */
    public function add(Request $request)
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
        ];

        $this->validate($request, $rules);
        $roles_id = 2;
        $regions_id = $request->input('regions_id', -1);
        $parent_id = $request->input('parent_id', -1);
        $warehouses_id = $request->input('distributors_warehouses_id', -1);

        if(Region::find($regions_id) == null)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Неправильно указан регион пользователя');

            return back()->withInput();
        }

        if($warehouses_id != \Auth::user()->warehouses->warehouse->id )
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Вы пытаетесь добавить пользователя не на свой склад');

            return back()->withInput();
        }

        if($roles_id == 2) {
            $user = User::find($parent_id);
            if ($user == null) {
                $request->session()->flash('status', 'error');
                $request->session()->flash('message', 'Вы не выбрали родителя дистрибьютора');

                return back()->withInput();
            }

            if ($user->roles_id != 2)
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

        /*
         * Прошли проверки на роли + регион + фишки ролей разных
         */
        $full_name = trim($request->input('full_name')); $phone = trim($request->input('phone'));
        $address   = trim($request->input('address'));   $birth_date = trim($request->input('birth_date'));
        $passport_serial = trim($request->input('passport_serial'));
        $password = trim($request->input('password')); $login = trim($request->input('login'));

        $passport_numeric = mb_substr($passport_serial, 2);
        if(!is_numeric($passport_numeric))
        {
            $request->session()->flash('status', 'error');
            $request->session()->flash('message', 'Некорректная серия паспорта дистрибьютора');

            return back()->withInput();
        }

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

        $registration_user->save();

        $registration_user = $registration_user->fresh();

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
        $request->session()->flash('message', 'Дистрибьютор '.$full_name.' успешно зарегистрирован. Регистрационный номер: '.$registration_user->id);

        return redirect()->back();
    }

    /*
     * AJAX DataTable выводим в таблицу всех дистрибьюторов дилера
     * GET JSON
     */
    public function distributors($parent_id = null)
    {
        $users = []; $warehouses_id = \Auth::user()->warehouses->warehouse->id;
        if($parent_id == null)
            $users = User::with('last_titles_model')->join('users_distributors',
                'users_distributors.users_id', '=', 'users.id')
                ->where('users_distributors.warehouses_id', $warehouses_id)
                ->where('users.roles_id', 2)->select(['users.*']);
        else
            $users = User::with('last_titles_model')->join('users_distributors',
                'users_distributors.users_id', '=', 'users.id')
                ->where('users_distributors.warehouses_id', $warehouses_id)
                ->where('users.parent_id', $parent_id)
                ->where('users.roles_id', 2)->select(['users.*']);


        return \Yajra\DataTables\Facades\DataTables::of($users)
            ->addColumn('details_url', function($users) {
                return route('dealer_api_detail_distributors', $users->id);
            })
            ->addColumn('last_titles', function($users) {
                if($users->last_titles_model == null)
                    return 'Отсутствует';
                if($users->last_titles_year_month != YearMonth::previous())
                    return '*'.$users->last_titles_model->name;
                else
                    return $users->last_titles_model->name;
            })
            ->addColumn('points', function($users) {
                return ($users->point_by_date(YearMonth::now()) == null) ? 0 : $users->point_by_date(YearMonth::now())->personal_points;
            })
            ->addColumn('action', function ($users) {
                if(\Auth::user()->roles_id == 1 || \Auth::user()->roles_id == 3)
                    return '<a title="Подробнее" alt="Подробнее" href="'.route('admin_user_page', ['id' => $users->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-eye"></i></a>';
                else
                    return '';
            })
            ->addColumn('is_active', function (User $users) {
                return ($users->is_active) ? "Да" : "Нет";
            })
            ->addColumn('children', function (User $users) {
                return User::where('parent_id', $users->id)->count();
            })
            ->make(true);
    }

    /*
     * AJAX DataTable выводим в таблицу только активных дистрибьюторов дилера
     * GET JSON
     */
    public function active_distributors(Request $request, $parent_id = null)
    {
        $users = []; $warehouses_id = \Auth::user()->warehouses->warehouse->id;
        if($parent_id == null)
            $users = User::with('last_titles_model')->join('users_distributors',
                'users_distributors.users_id', '=', 'users.id')
                ->where('users_distributors.warehouses_id', $warehouses_id)
                ->where('users.is_active', true)
                ->where('users.roles_id', 2)->select(['users.*']);
        else
            $users = User::with('last_titles_model')->join('users_distributors',
                'users_distributors.users_id', '=', 'users.id')
                ->where('users_distributors.warehouses_id', $warehouses_id)
                ->where('users.parent_id', $parent_id)
                ->where('users.is_active', true)
                ->where('users.roles_id', 2)->select(['users.*']);


        return \Yajra\DataTables\Facades\DataTables::of($users)
            ->addColumn('details_url', function($users) {
                return route('dealer_api_detail_distributors', ['id' => $users->id]);
            })
            ->addColumn('last_titles', function($users) {
                if($users->last_titles_model == null)
                    return 'Отсутствует';
                if($users->last_titles_year_month != YearMonth::previous())
                    return '*'.$users->last_titles_model->name;
                else
                    return $users->last_titles_model->name;
            })
            ->addColumn('is_active', function (User $users) {
                return ($users->is_active) ? "Да" : "Нет";
            })
            ->addColumn('points', function($users) {
                return ($users->point_by_date(YearMonth::now()) == null) ? 0 : $users->point_by_date(YearMonth::now())->personal_points;
            })
            ->addColumn('children', function (User $users) {
                return User::where('parent_id', $users->id)->count();
            })
            ->addColumn('action', function ($users) {
                return '<a title="Подробнее" alt="Подробнее" href="'.route('admin_user_page', ['id' => $users->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-eye"></i></a>';
            })
            ->make(true);
    }

    /*
     * AJAX DataTable дополнительная информация по клику
     * GET JSON
     */
    public function distributors_detail($id = null)
    {
        $warehouse_id = UserDistributor::where('users_id', $id)->first();
        $warehouses = [];
        if($warehouse_id != null)
            $warehouses = Warehouse::where('id', $warehouse_id->warehouses_id)->get();

        return Datatables::of($warehouses)
            ->addColumn('regions_id', function ($warehouses) {
                return $warehouses->region->name;
            })
            ->make(true);
    }
}
