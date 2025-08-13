<?php

namespace App\Http\Controllers\Admin;

use App\Facades\YearMonth;
use App\Models\Base\Region;
use App\Models\Dealers\DealerWarehouseItem;
use App\Models\Distributors\DistributorOrder;
use App\Models\Distributors\DistributorOrderItem;
use App\Models\Distributors\UserDistributor;
use App\Models\UserDealer;
use App\Models\UserStateHistories;
use App\Models\Warehouses\Warehouse;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Yajra\DataTables\DataTables;
use App\User;

class WarehouseController extends Controller
{
    /*
     * Show all warehouses in database
     */
    public function show()
    {
        $warehouses = Warehouse::get();
        $warehouses_without_dealers = [];
        foreach ($warehouses as $warehouse)
        {
            if(count($warehouse->user_dealer) == 0)
                $warehouses_without_dealers[] = $warehouse;
        }
        return view('admin.warehouses', [
            'page_title' => 'Панель управления',
            'page_name' => 'Все склады',
            'warehouses_without_dealers' => $warehouses_without_dealers
        ]);
    }

    /*
     * Show single warehouses data
     */
    public function single_warehouses($id = null)
    {
        $warehouse = Warehouse::find($id);
        if($warehouse == null)
            return abort(404);

        $data = [];
        foreach (YearMonth::dates_range(12, 0, 1) as $year_month)
        {
            $count = DistributorOrderItem::join('distributors_orders',
                'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
                ->where('distributors_orders.year_month', $year_month)
                ->where('distributors_orders.warehouses_id', $id)
                ->sum('distributors_orders_items.quantity');
            $year  = mb_substr($year_month, 0, 4);
            $month = mb_substr($year_month, 4);

            $data[] = [
                'year_month' => $year.'-'.$month,
                'count'      => $count,
            ];
        }

        return view('admin.warehouses_single', [
            'page_title' => 'Панель управления',
            'page_name'  => 'Информация о '.$warehouse->name,
            'warehouse'  => $warehouse,
            'orders_data' => $data,
        ]);
    }

    /*
     * Show form added warehouses
     */
    public function add()
    {
        $regions = Region::get();
        return view('admin.warehouses_add', [
            'page_title' => 'Панель управления',
            'page_name' => 'Добавление склада',
            'regions' => $regions,
        ]);
    }

    /*
     * Show form edited warehouses
     */
    public function edit(Request $request, $id = null)
    {
        $warehouse = Warehouse::find($id);
        if($warehouse == null)
            return redirect()->route('main_page_for_all');

        $regions = Region::get();
        return view('admin.warehouses_edit', [
            'page_title' => 'Панель управления',
            'page_name' => 'Редактирование склада',
            'regions' => $regions,
            'warehouse' => $warehouse,
        ]);
    }

    /*
     * POST add warehouse
     */
    public function put(Request $request)
    {
        $rules = [
            'name' => 'required|unique:warehouses|max:300',
            'regions_id' => 'required|integer',
        ];

        $this->validate($request, $rules);

        $name = $request->input('name'); $region_id = $request->input('regions_id');
        $is_active = $request->input('is_active', false);
        $dealers_id_array = $request->input('dealers_id', false);

        if(Region::find($region_id) == null)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Не указан регион');

            return redirect()->withInput()->back();
        }

        $warehouse = Warehouse::create([
            'name' => $name,
            'regions_id' => $region_id,
            'main_warehouses' => false,
            'is_active' => (!empty($is_active) && $is_active) ? true : false,
        ]);
        $warehouse = $warehouse->fresh();

        $create_dealers = false; $dealer = null;
        if(!empty($dealers_id_array) && count($dealers_id_array) > 0)
        {
            $unique = [];
            foreach ($dealers_id_array as $dealer_id)
            {
                if($dealer_id == null)
                    continue;

                if(!isset($unique[$dealer_id]))
                    $unique[$dealer_id] = true;
                else
                    continue;

                $dealer = User::find($dealer_id);
                if($dealer->roles_id == 3 && UserDealer::where('users_id', $dealer->id)->count() == 0)
                {
                    UserDealer::create([
                        'users_id' => $dealer->id,
                        'warehouses_id' => $warehouse->id,
                        'main_warehouses' => false,
                        'main_warehouses_id' => Warehouse::where('main_warehouses', true)->first()->id,
                    ]);
                    $create_dealers = true;
                }
            }
        }

        $request->session()->flash('status' , 'success');

        if($create_dealers == false)
            $request->session()->flash('message', 'Склад "'.$name.'" успешно добавлен в базу');
        else
            $request->session()->flash('message', 'Склад "'.$name.'" успешно добавлен в базу. Дилер склада: '.$dealer->full_name);
        return redirect()->back();
    }

    /*
     * POST update warehouse
     */
    public function update(Request $request)
    {
        $rules = [
            'regions_id' => 'required|integer',
        ];

        $this->validate($request, $rules);

        $name = $request->input('name'); $region_id = $request->input('regions_id');
        $is_active = $request->input('is_active', false);

        $warehouse_id = $request->input('warehouses_id');
        $dealers_id_array = $request->input('dealers_id', false);


        if(Region::find($region_id) == null)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Не указана страна');

            return redirect()->withInput()->back();
        }

        $warehouse = Warehouse::find($warehouse_id);
        if($warehouse == null)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Редактируемого склада не существует');

            return redirect()->withInput()->back();
        }
        $unique_name = Warehouse::where('name', $name)->where('id', '!=', $warehouse->id)->count() == 0 ? true : false;

        if(!$unique_name)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Вы пытаетесь изменить название склада, но такой название уже существует');

            return redirect()->back();
        }

        if(empty($dealers_id_array) && count($dealers_id_array) == 0)
        {
            $user_dealer = UserDealer::where('warehouses_id', $warehouse_id)->get();
            foreach ($user_dealer as $dealer)
                $dealer->delete();
        }
        elseif(!empty($dealers_id_array) && count($dealers_id_array) >= 1)
        {
            $user_dealer = UserDealer::where('warehouses_id', $warehouse_id)->get();
            foreach ($user_dealer as $dealer)
                $dealer->delete();

            foreach ($dealers_id_array as $dealer)
            {
                if(User::find($dealer) != null && User::find($dealer)->roles_id == 3 && UserDealer::where('users_id', $dealer)->count() == 0)
                    UserDealer::create([
                        'users_id' => $dealer,
                        'warehouses_id' => $warehouse_id,
                        'main_warehouses' => false,
                        'main_warehouses_id' => Warehouse::where('main_warehouses', true)->first()->id,
                    ]);
            }

        }

        $warehouse->name = $name; $warehouse->regions_id = $region_id;
        $warehouse->is_active = (!empty($is_active) && $is_active) ? true : false;

        $warehouse->save();

        $request->session()->flash('status' , 'success');
        $request->session()->flash('message', 'Склад успешно изменён');

        return redirect()->back();
    }

    /*
     * GET delete warehouse
     */
    public function delete(Request $request, $id = null)
    {
        $warehouse = Warehouse::find($id);
        if($warehouse == null)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Вы пытаетесь удалить несуществующий Склад');

            return redirect()->back();
        }
        if(count($warehouse->user_dealer) != 0)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Вы пытаетесь удалить Склад, к которому привязан дилер');

            return redirect()->back();
        }
        $name = $warehouse->name; $warehouse->delete();
        $request->session()->flash('status' , 'success');
        $request->session()->flash('message', 'Склад "'.$name.'" удален из базы данных');

        return redirect()->route('admin_warehouses_page');
    }

    /*
     * GET restore warehouse
     */
    public function restore(Request $request, $id = null)
    {
        $warehouse = Warehouse::onlyTrashed()->find($id);
        if($warehouse == null)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Вы пытаетесь восстановить несуществующий/активный Склад');

            return redirect()->back();
        }
        $name = $warehouse->name; $warehouse->restore();
        $request->session()->flash('status' , 'success');
        $request->session()->flash('message', 'Склад "'.$name.'" успешно восстановлен');

        return redirect()->route('admin_warehouses_page');
    }

    /*
     * API for show all warehouses
     */
    public function warehouses(DataTables $dataTables)
    {
        $query = Warehouse::select();

        return $dataTables->eloquent($query)
            ->addColumn('full_name', function (Warehouse $warehouse) {
                $dealers = ''; $count = count($warehouse->user_dealer);
                foreach ($warehouse->user_dealer as $i=>$dealer)
                {
                   if($count-1 == $i)
                        $dealers .= $dealer->user->full_name;
                    else
                        $dealers .= $dealer->user->full_name.',  ';
                }
                return $dealers !== '' ? $dealers : 'Отсутствует';
            })
            ->addColumn('regions_id', function (Warehouse $warehouse) {
                return $warehouse->region->name;
            })
            ->addColumn('details_url', function($warehouse) {
                return route('admin_api_detail_warehouses', $warehouse->id);
            })
            ->addColumn('action', function ($warehouse) {
                if(\Auth::user()->roles_id == 1)
                    return '<a title="Редактировать" href="'.route('admin_warehouses_edit_form_page', ['id' => $warehouse->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-edit"></i></a>
                            <a title="Статистика" href="'.route('admin_warehouses_single_page', ['id' => $warehouse->id]).'" class="btn btn-sm btn-success"><i class="fa fa-bar-chart"></i></a>';
                else
                    return '<a title="Статистика" href="'.route('admin_warehouses_single_page', ['id' => $warehouse->id]).'" class="btn btn-sm btn-success"><i class="fa fa-bar-chart"></i></a>
                            <a title="Товары" href="'.route('main_warehouses_items_list_page', ['id' => $warehouse->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-indent"></i></a>';
            })
            ->addColumn('main_warehouses', function (Warehouse $warehouse) {
                return ($warehouse->main_warehouses) ? "Да" : "Нет";
            })
            ->addColumn('is_active', function (Warehouse $warehouse) {
                return ($warehouse->is_active) ? "Да" : "Нет";
            })
            ->make(true);
    }

    /*
     * API for show all deleted warehouses
     */
    public function deleted_warehouses(DataTables $dataTables)
    {
        $query = Warehouse::onlyTrashed()->select();

        return $dataTables->eloquent($query)
            ->addColumn('regions_id', function (Warehouse $warehouse) {
                return $warehouse->region->name;
            })
            ->addColumn('details_url', function($warehouse) {
                return route('admin_api_detail_warehouses', $warehouse->id);
            })
            ->addColumn('action', function ($warehouse) {
                return '<a href="'.route('admin_warehouses_restore_get_page', ['id' => $warehouse->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-edit"></i>Восстановить</a>';
            })
            ->addColumn('is_active', function (Warehouse $warehouse) {
                return ($warehouse->is_active) ? "Да" : "Нет";
            })
            ->make(true);
    }

    /*
     * API for show items by warehouses
     */
    public function detail_warehouses($id)
    {
        $warehouses_items = DealerWarehouseItem::where('warehouses_id', $id)->get();

        return Datatables::of($warehouses_items)
            ->addColumn('name', function ($warehouses_items) {
                return $warehouses_items->item->name;
            })
            ->addColumn('code', function ($warehouses_items) {
                return $warehouses_items->item->code;
            })
            ->addColumn('count', function ($warehouses_items) {
                return $warehouses_items->quantity;
            })
            ->make(true);
    }

    /*
     * API for ajax distributors warehouses
     */
    public function distributors($mode = 'all', $warehouse_id)
    {
        $users = [];
        if($mode == 'all')
            $users = User::join('users_distributors',
                'users_distributors.users_id', '=', 'users.id')
                ->where('users_distributors.warehouses_id', $warehouse_id)
                ->select('users.*');
        else
            $users = User::join('users_distributors',
                'users_distributors.users_id', '=', 'users.id')
                ->where('users_distributors.warehouses_id', $warehouse_id)
                ->where('users.is_active', true)
                ->select('users.*');

        return \Yajra\DataTables\Facades\DataTables::of($users)
            ->addColumn('details_url', function($users) {
                return route('admin_api_detail_distributors', $users->id);
            })
            ->addColumn('last_state', function($users) {
                $states = UserStateHistories::with('title')->where('users_id', $users->id)->where('year_month', '!=', YearMonth::now())->orderByDesc('year_month')->first();
                if($states == null)
                    return 'Статус отсутствует';
                return $states->title->name;
            })
            ->addColumn('points', function($users) {
                return ($users->point_by_date(YearMonth::now()) == null) ? 0 : $users->point_by_date(YearMonth::now())->personal_points;
            })
            ->addColumn('action', function ($users) {
                if(\Auth::user()->roles_id == 1)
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
     * API for ajax live search
     */
    public function dealers(Request $request)
    {
        $name = trim($request->input('name', ''));
        $mode = $request->input('mode', null);

        if(is_numeric($name))
        {
            $users = User::where('roles_id', 3)->where('id', 'LIKE', $name.'%')->limit(10)->get();
            $answer = '<ul class="ajax_search_list">';
            foreach ($users as $user)
            {
                if(UserDealer::where('users_id', $user->id)->count() == 0 && $mode == null)
                    $answer .= '<li class="dealers_name_li" data-id="'.$user->id.'">ID:'.$user->id.'  '.$user->full_name.'</li>';
                elseif($mode == 'wallet')
                    $answer .= '<li class="dealers_name_li" data-id="'.$user->id.'">ID:'.$user->id.'  '.$user->full_name.'</li>';
            }
            $answer .= '</ul>';

            echo $answer;
            exit();
        }

        if(mb_strlen($name) >= 2)
        {
            $users = User::where('roles_id', 3)->where('full_name', 'LIKE', '%'.$name.'%')->limit(10)->get();
            $answer = '<ul class="ajax_search_list">';
            foreach ($users as $user)
            {
                if(UserDealer::where('users_id', $user->id)->count() == 0 && $mode == null)
                    $answer .= '<li class="dealers_name_li" data-id="'.$user->id.'">ID:'.$user->id.'  '.$user->full_name.'</li>';
                elseif($mode == 'wallet')
                    $answer .= '<li class="dealers_name_li" data-id="'.$user->id.'">ID:'.$user->id.'  '.$user->full_name.'</li>';
            }
            $answer .= '</ul>';

            echo $answer;
            exit();
        }
    }
}
