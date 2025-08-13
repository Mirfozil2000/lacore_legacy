<?php

namespace App\Http\Controllers\Admin;

use App\Models\UserTitle;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\User;
use App\Models\UserStateHistories;
use App\Facades\YearMonth;

class TitleDistributor extends Controller
{
    static $by_year_month;
    public function show()
    {
        return view('admin.titles_distributors', [
            'page_title' => 'Панель управления',
            'page_name' => 'Сортировка по званиям',
            'titles' => UserTitle::get(),
        ]);
    }

    public function titles_distributors($title_id = 0, $year_month = 0)
    {
        self::$by_year_month = $year_month;

        $users_id = UserStateHistories::where('users_titles_id', $title_id)->where('year_month', $year_month)->select('users_id')->get();
        $list_users_id = [];
        foreach ($users_id as $user)
            $list_users_id[] = $user->users_id;

        $users = User::where('users.roles_id', 2)
            ->whereIn('id', $list_users_id)
            ->select();

        return \Yajra\DataTables\Facades\DataTables::of($users)
            ->addColumn('details_url', function($users) {
                return route('admin_api_detail_states_histories', $users->id);
            })
            ->addColumn('last_state', function($users) {
                $states = UserStateHistories::with('title')
                    ->where('users_id', $users->id)
                    ->where('year_month', TitleDistributor::$by_year_month)
                    ->first();
                if($states == null)
                    return 'Статус отсутствует';
                return $states->title->name;
            })
            ->addColumn('is_active', function($users) {
                return ($users->is_active == true) ? 'Да' : 'Нет';
            })
            ->addColumn('points', function($users) {
                return ($users->point_by_date(TitleDistributor::$by_year_month) == null) ? 0 : $users->point_by_date(TitleDistributor::$by_year_month)->personal_points;
            })
            ->addColumn('action', function ($users) {
                return '<a title="Подробнее" alt="Подробнее" href="'.route('admin_user_page', ['id' => $users->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-eye"></i></a>'.
                    ' <a title="Дерево" alt="Дерево" href="'.route('admin_tree_view_page', ['start_id' => $users->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-tree"></i></a>';
            })
            ->addColumn('children', function (User $users) {
                return User::where('parent_id', $users->id)->count();
            })
            ->make(true);
    }

    public function detail_users_titles($id)
    {
        $data = UserStateHistories::with('title')->where('users_id', $id)->orderByDesc('year_month')->select();

        return \Yajra\DataTables\Facades\DataTables::of($data)
            ->addColumn('users_titles_id', function($state) {
                if($state == null)
                    return "Отсутствует";
                return $state->title->name;
            })->addColumn('year_month', function($state) {
                return mb_substr($state->year_month, 0, 4).'-'.mb_substr($state->year_month, 4);
            })->make(true);
    }
}
