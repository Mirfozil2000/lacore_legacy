<?php

namespace App\Http\Controllers\Admin;

use App\Facades\YearMonth;
use App\Models\Distributors\UserDistributor;
use App\Models\UserDealer;
use App\Models\UserStateHistories;
use App\Models\Warehouses\Warehouse;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\User;
use Yajra\DataTables\DataTables;

class DealerController extends Controller
{
    /*
     * Show all warehouses in database
     */
    public function show()
    {
        $users = User::where('roles_id', 3)->get();
        $dealers_without_warehouses = [];
        foreach ($users as $user)
            if(UserDealer::where('users_id', $user->id)->count() == 0)
                $dealers_without_warehouses[] = $user;

        return view('admin.dealers', [
            'page_title' => 'Панель управления',
            'page_name' => 'Дилеры системы LaCore',
            'dealers_without_warehouses' => $dealers_without_warehouses,
        ]);
    }

    public function show_distributors($id)
    {
        $warehouse = Warehouse::find($id);
        if($warehouse == null)
            return abort(404);

        return view('admin.dealers_distributors', [
            'page_title' => 'Панель управления',
            'page_name' => 'Дилеры системы LaCore',
            'warehouse' => $warehouse,
        ]);
    }

    /*
     * API for show all distributors by dealers_id
     */
    public function dealers_distributors(DataTables $dataTables, $id)
    {
        $users = User::join('users_distributors', 'users_distributors.users_id', '=', 'users.id')->where('users_distributors.warehouses_id', $id)->select(['users.*']);
        return $dataTables->eloquent($users)
            ->addColumn('details_url', function($users) {
                return route('admin_api_detail_distributors', $users->id);
            })
            ->addColumn('last_titles', function($users) {
                if($users->last_titles_model == null)
                    return 'Отсутствует';
                if($users->last_titles_year_month != YearMonth::previous())
                    return '*'.$users->last_titles_model->name;
                else
                    return $users->last_titles_model->name;
            })
            ->addColumn('children', function (User $users) {
                return User::where('parent_id', $users->id)->count();
            })
            ->addColumn('points', function($users) {
                $year_month = date('Y')*100 + (int)date('m');
                return $users->point_by_date($year_month) == null ? 0 : $users->point_by_date($year_month)->personal_points;
            })
            ->addColumn('is_active', function (User $users) {
                return ($users->is_active) ? "Да" : "Нет";
            })
            ->addColumn('action', function ($users) {
                return '<a title="Подробнее" alt="Подробнее" href="'.route('admin_user_page', ['id' => $users->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-eye"></i></a>';
            })
            ->make(true);
    }

    /*
     * API for show all dealers
     */
    public function dealers(DataTables $dataTables)
    {
        $users = User::where('roles_id', 3)->select();

        return $dataTables->eloquent($users)
            ->addColumn('details_url', function($users) {
                return route('admin_api_detail_dealers', $users->id);
            })
            ->addColumn('action', function ($users) {
                return '<a href="'.route('admin_user_page', ['id' => $users->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-user"></i> Подробнее</a>';
            })
            ->addColumn('is_active', function (User $users) {
                return ($users->is_active) ? "Да" : "Нет";
            })
            ->make(true);
    }


    /*
     * API for show warehouses to dealer
     */
    public function detail_dealers($id)
    {
        $dealer = UserDealer::where('users_id', $id)->first();
        $warehouses = [];
        if($dealer != null)
            $warehouses = Warehouse::where('id', $dealer->warehouses_id)->get();


        return Datatables::of($warehouses)
            ->addColumn('regions_id', function ($warehouses) {
                return $warehouses->region->name;
            })
            ->make(true);
    }
}
