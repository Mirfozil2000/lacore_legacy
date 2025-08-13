<?php

namespace App\Http\Controllers\Admin;

use App\Facades\YearMonth;
use App\Models\MarketingPlan\Qualification;
use App\Models\Salary\SalaryCalculate;
use App\Models\UserPoint;
use App\Models\UserStateHistories;
use App\Models\UserTitle;
use App\Models\Wallet;
use App\Models\WalletHistories;
use App\Tools\DistributorsTree;
use App\Tools\DistributorStructure;
use App\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Yajra\DataTables\Facades\DataTables;

class SalaryController extends Controller
{
    /*
     * Отображение зарплат
     * HTML
     */
    public function show()
    {
        $min_year_month = UserStateHistories::min('year_month');
        return view('admin.salary', [
            'page_title' => 'Панель управления',
            'page_name' => 'Выплаты в сеть',
            'min_year_month' => $min_year_month,
        ]);
    }

    /*
     * Таблица с зарплатами
     * DataTables JSON
     */
    public function salary_all($mode = null, $year_month = null)
    {
        $salary = [];
        if($mode == null)
            $salary = UserStateHistories::join('users',
                'users_states_histories.users_id', '=', 'users.id')
                ->join('users_titles',
                    'users_titles.id', '=', 'users_states_histories.users_titles_id')
                ->where('users_states_histories.personal_points', '>=', 70)
                ->select(['users.full_name', 'users_states_histories.*', 'users_titles.name']);
        else
        {
            //Вывод таблиц для директоров
            if($mode == 'd')
            {
                $salary = UserStateHistories::join('users',
                    'users_states_histories.users_id', '=', 'users.id')
                    ->join('users_titles',
                        'users_titles.id', '=', 'users_states_histories.users_titles_id')
                    ->where('users_states_histories.personal_points', '>=', 70)
                    ->where('users_states_histories.year_month', $year_month)
                    ->where('users_states_histories.users_titles_id', '>', 9)
                    ->select(['users.full_name', 'users_states_histories.*', 'users_titles.name']);
            }
            elseif($mode == 'tm') //Для топ-менеджеров
            {
                $salary = UserStateHistories::join('users',
                    'users_states_histories.users_id', '=', 'users.id')
                    ->join('users_titles',
                        'users_titles.id', '=', 'users_states_histories.users_titles_id')
                    ->where('users_states_histories.personal_points', '>=', 70)
                    ->where('users_states_histories.year_month', $year_month)
                    ->where('users_states_histories.users_titles_id', 9)
                    ->select(['users.full_name', 'users_states_histories.*', 'users_titles.name']);
            }
            else //Для всех остальных (кто ниже ТМ)
                $salary = UserStateHistories::join('users',
                    'users_states_histories.users_id', '=', 'users.id')
                    ->join('users_titles',
                        'users_titles.id', '=', 'users_states_histories.users_titles_id')
                    ->where('users_states_histories.personal_points', '>=', 70)
                    ->where('users_states_histories.year_month', $year_month)
                    ->where('users_states_histories.users_titles_id', '<', 9)
                    ->select(['users.full_name', 'users_states_histories.*', 'users_titles.name']);
        }

        return DataTables::of($salary)
            ->addColumn('bonus_sum', function($salary) {
                return UserStateHistories::where('id', $salary->id)->sum(DB::raw('personal_bonus+step_bonus+level_bonus+director_bonus'));
            })
            ->addColumn('action', function ($state) {
                if(\Auth::user()->roles_id == 1)
                    return '<a title="Подробнее" alt="Подробнее" href="'.route('admin_user_page', ['id' => $state->users_id]).'" class="btn btn-sm btn-primary"><i class="fa fa-eye"></i></a>';
                else
                    return '';
            })
            ->addColumn('money_sum', function($salary) {
                return number_format(
                    UserStateHistories::where('id', $salary->id)
                        ->sum(DB::raw('personal_bonus+step_bonus+level_bonus+director_bonus'))*4000,
                    0
                ).' сум';
            })
            ->make(true);
    }

    /*
     * Интерфейс для рассчета зарплат
     * HTML
     */
    public function show_calculation()
    {
        $data = [];
        $min_year_month = UserStateHistories::min('year_month')+1;
        foreach (YearMonth::dates_range(1000) as $year_month)
        {
            if($year_month < $min_year_month)
                break;

            $lo = UserPoint::where('year_month', $year_month)->sum('personal_points');
            $salary = UserStateHistories::where('year_month', $year_month)
                ->sum(DB::raw('personal_bonus + step_bonus + level_bonus + director_bonus'))*4000;
            $data[] = [
                'personal_points' => $lo,
                'salary' => $salary,
                'got_salary' => UserStateHistories::where('year_month', $year_month)->where('personal_bonus', '>', 1)->count()-1,
                'count_points' => UserPoint::where('year_month', $year_month)->count(),
                'data' => mb_substr($year_month, 0, 4).'-'.mb_substr($year_month, 4),
                'calculate' => SalaryCalculate::where('year_month', $year_month)->first()
            ];
        }


        return view('admin.salary_calculate', [
            'page_title' => 'Панель управления',
            'page_name' => 'Расчет зарплат',
            'data' => $data,
        ]);
    }

    /*
     * Расчет зарплат
     * Ajax method
     */
    public function start_calculate($year_month = null)
    {
        $year_month = (int)$year_month;
        $result = new \stdClass(); $result->{'state'} = 'error';
        if(is_integer($year_month))
        {
            $calculate_status = SalaryCalculate::where('year_month', $year_month)->first();
            if( ($calculate_status == null || $calculate_status->calculate == false) && YearMonth::previous() == $year_month )
            {
                $root = User::with('user_point')->where('roles_id', 1)->first();
                $tree = new DistributorsTree($root);
                $salary = $tree->save_data();
                $result->{'state'} = 'success'; $result->{'salary'} = number_format($salary, 0);
            }
            else
            {
                if(isset($calculate_status) && $calculate_status->calculate == true)
                {
                    foreach (UserStateHistories::where('year_month', YearMonth::previous())->get() as $state)
                    {
                        $state->delete();
                    }
                    $calculate_status->delete();

                    $root = User::with('user_point')->where('roles_id', 1)->first();
                    $tree = new DistributorsTree($root);
                    $salary = $tree->save_data();
                    $result->{'state'} = 'success'; $result->{'salary'} = number_format($salary, 0);
                }
            }
        }

        return json_encode($result);
    }
}
