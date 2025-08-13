<?php

namespace App\Http\Controllers\Distributor;

use App\Models\UserStateHistories;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Yajra\DataTables\Facades\DataTables;

class SalaryController extends Controller
{
    public function show()
    {
        $user = Auth::user();
        $last_salary = number_format(UserStateHistories::where('users_id', $user->id)->orderByDesc('year_month')->first()->salary(), 0);
        $max_salary = UserStateHistories::where('users_id', $user->id)->select(['year_month', DB::raw('max((personal_bonus+level_bonus+director_bonus+step_bonus)*4000)')])->groupBy('year_month')->orderByDesc('max')->first();

        $salary_histories = UserStateHistories::where('users_id', $user->id)->select(['year_month', DB::raw('max((personal_bonus+level_bonus+director_bonus+step_bonus)*4000)')])->groupBy('year_month')->orderBy('year_month')->get();

        return view('distributors.statistics', [
            'page_title' => 'Личный кабинет',
            'page_name' => 'Ваша зарплата',
            'last_salary' => $last_salary,
            'max_salary' => $max_salary,
            'salary_histories' => $salary_histories,
        ]);
    }

    public function salary()
    {
        $salary = UserStateHistories::join('users',
            'users_states_histories.users_id', '=', 'users.id')
            ->join('users_titles',
                'users_titles.id', '=', 'users_states_histories.users_titles_id')
            ->where('users.id', \Auth::user()->id)
            ->select(['users.full_name', 'users_states_histories.*', 'users_titles.name']);

        return DataTables::of($salary)
            ->addColumn('bonus_sum', function($salary) {
                return UserStateHistories::where('id', $salary->id)->sum(DB::raw('personal_bonus+step_bonus+level_bonus+director_bonus'));
            })
            ->addColumn('money_sum', function($salary) {
                return number_format(
                        UserStateHistories::where('id', $salary->id)
                            ->sum(DB::raw('personal_bonus+step_bonus+level_bonus+director_bonus'))*4000,
                        0
                    ).' сум';
            })
            ->addColumn('year_month', function($salary) {
                return mb_substr($salary->year_month, 0, 4).'-'.mb_substr($salary->year_month, 4).'-01';
            })
            ->make(true);
    }
}
