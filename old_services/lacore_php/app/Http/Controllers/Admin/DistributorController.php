<?php

namespace App\Http\Controllers\Admin;

use App\Facades\YearMonth;
use App\Models\Distributors\UserDistributor;
use App\Models\UserPoint;
use App\Models\UserStateHistories;
use App\Models\UserTitle;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\Warehouses\Warehouse;
use Illuminate\Support\Facades\Auth;
use Yajra\DataTables\DataTables;
use App\User;

class DistributorController extends Controller
{
    /*
 * Show all warehouses in database
 */
    public static $tmp;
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
    public function show()
    {
        $registration = [];
        $personal_points = [];
        foreach (YearMonth::dates_range(14, 0, 1) as $year_month)
        {
            $count = User::whereBetween('created_at', [
                mb_substr($year_month, 0, 4).'-'.mb_substr($year_month, 4).'-01 00:00:00',
                mb_substr($year_month, 0, 4).'-'.mb_substr($year_month, 4).'-'.$this->day_count[(int)mb_substr($year_month, 4)].' 23:59:59',
            ])->count();


            $points = UserPoint::where('year_month', $year_month)->sum('personal_points');
            $personal_points[] = [
                'year_month' => $year_month,
                'personal_points' => $points,
            ];
            $registration[] = [
                'year_month' => $year_month,
                'count' => $count,
            ];
        }

        
        return view('admin.distributors', [
            'page_title' => 'Панель управления',
            'page_name' => 'Дистрибьюторы системы LaCore',
            'personal_points' => $personal_points,
            'registrations' => $registration,
        ]);
    }

    /*
     * First line distributors
     */
    public function show_children($id = null)
    {
        $user = User::find($id);
        if($user == null)
            return abort(404);

        return view('admin.distributors_children', [
            'page_title' => 'Панель управления',
            'page_name' => 'Подписчики '.$user->full_name,
            'parent' => $user,
        ]);
    }

    /*
     * API for show all distributors
     */
    public function distributors(Request $request, $parent_id = null)
    {
        $users = [];
        if($parent_id == null)
            $users = User::where('roles_id', 2)->select();
        else
            $users = User::where('roles_id', 2)->where('parent_id', $parent_id)->select();

        if(Auth::user()->roles_id == 2 && Auth::user()->id != $parent_id)
            return [];

        return \Yajra\DataTables\Facades\DataTables::of($users)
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
     * API for show all active distributors
     */
    public function active_distributors(Request $request, $parent_id = null)
    {
        $users = [];
        if($parent_id == null)
            $users = User::where('roles_id', 2)->where('is_active', true)->select();
        else
            $users = User::where('roles_id', 2)->where('is_active', true)->where('parent_id', $parent_id)->select('users.*');

        if(Auth::user()->roles_id == 2 && Auth::user()->id != $parent_id)
            return [];

        return \Yajra\DataTables\Facades\DataTables::of($users)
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
            ->addColumn('is_active', function (User $users) {
                return ($users->is_active) ? "Да" : "Нет";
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
            ->addColumn('children', function (User $users) {
                return User::where('parent_id', $users->id)->count();
            })
            ->make(true);
    }


    /*
     * API for show warehouses to dealer
     */
    public function detail_distributors($id)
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
