<?php

namespace App\Http\Controllers\Admin;

use App\Facades\YearMonth;
use App\Models\Distributors\DistributorOrder;
use App\Models\Salary\SalaryCalculate;
use App\Models\UserPoint;
use App\Models\UserStateHistories;
use App\Models\UserStructure;
use App\Tools\DistributorsTree;
use App\Tools\UserMap;
use App\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class TreeView extends Controller
{
    public $tree_data;
    public function show($start_id = -1)
    {
        if(\Auth::user()->roles_id == 2 && \Auth::user()->id != $start_id)
            return abort(404);

        return view('admin.tree_view', [
            'page_title' => 'Панель управления',
            'page_name' => 'Иерархия пользователей',
            'start_id' => $start_id,
        ]);
    }

    public function check_data($year_month = null)
    {
        $result = new \stdClass(); $salary_calc = SalaryCalculate::where('year_month', YearMonth::now()-1)->first();

        if($salary_calc == null || $salary_calc->calculate == false)
            $salary_calc = false;
        else
            $salary_calc = true;

        if($year_month == null || $year_month > YearMonth::now()+1)
        {
            $result->{'state'} = 'error'; $result->{'message'} = 'Incorrect year_month';
            return json_encode($result);
        }


        if($year_month == YearMonth::now() || ($year_month == YearMonth::now()-1 && !$salary_calc))
        {
            $structure = UserStructure::where('year_month', $year_month)->orderByDesc('created_at')->first();
            $distributor_order = DistributorOrder::where('year_month', $year_month)->orderByDesc('created_at')->first();

            if($structure == null || strtotime($structure->created_at) < strtotime($distributor_order->created_at))
            {
                $result->{'state'} = 'need-update';
            }
            else
            {
                $result->{'state'} = 'success';
            }

            return json_encode($result);
        }

        if($year_month < YearMonth::now())
        {
            $result->{'state'} = 'success';
            return json_encode($result);
        }

        $result->{'state'} = 'error'; $result->{'message'} = 'No data';
        return json_encode($result);
    }

    public function calculate_structure_points($year_month = null)
    {
        $map = new UserMap($year_month);
        echo 'success';
    }

    public function get_children($parent_id, $year_month = null)
    {
        $result = [];
        if($year_month == null)
            $year_month = YearMonth::previous();

        $mode_only_structure = ($year_month == YearMonth::now()) ? true : false;
        $salary_calculate = SalaryCalculate::where('year_month', $year_month)->first();
        if( ($salary_calculate == null || $salary_calculate->calculate == false) && YearMonth::now()-1 == $year_month)
        {
            $mode_only_structure = true;
        }

        $children = User::where('parent_id', $parent_id)->orderBy('full_name')->get();
        foreach ($children as $child)
        {
            $states = UserStateHistories::where('users_id', $child->id)->where('year_month',  $year_month)->orderByDesc('year_month')->first();
            if($states == null && UserStructure::where('users_id', $child->id)->where('year_month', $year_month)->first() == null && $mode_only_structure )
            {
               
                $this->get_children($child->id, $year_month);
            }
            else
            {
                
                if($states == null)
                {     
                    $data = [];
                    if ($mode_only_structure)
                    {
                        $points = UserPoint::where('users_id', $child->id)->where('year_month', $year_month)->first();
                        $structure = UserStructure::where('users_id', $child->id)->where('year_month', $year_month)->first();
                        $data[0] = $structure->structure_points;
                        $data[1] = $structure->structure_points;
                        $data[2] = $points == null ? 0 : $points->personal_points;
                    }
                    else
                        $data = $this->get_structure($child, $year_month);
                    $group_points = $data[0]; $structure_points = $data[1];
                    
                    if($group_points == 0 && $structure_points == 0)
                        continue;
                    
                    $user_point = UserPoint::where('users_id', $child->id)->where('year_month', $year_month)->first();
                    $result[] = [
                        'id' => $child->id,
                        'text' => $this->text_data($child, null, $group_points, $structure_points,  ($user_point != null ? $user_point : (isset($data[2]) ? $data[2] : 0)), $mode_only_structure),
                        'children' => (User::where('parent_id', $child->parent_id)->count() == 0)? false : true,
                    ];
                }
                else
                {
                    $result[] = [
                        'id' => $child->id,
                        'text' => $this->text_data($child, $states),
                        'children' => (User::where('parent_id', $child->parent_id)->count() == 0)? false : true,
                    ];
                }
            }
        }
        return $result;
    }

    public function data(Request $request, $year_month = null)
    {
        $result = [];
        if($year_month == null) $year_month = YearMonth::previous();
        $mode_only_structure = ($year_month == YearMonth::now()) ? true : false;
        
        $salary_calculate = SalaryCalculate::where('year_month', $year_month)->first();
        if( ($salary_calculate == null || $salary_calculate->calculate == false) && YearMonth::now()-1 == $year_month)
        {
            $mode_only_structure = true;
        }

        if(!is_numeric($request->get('id', null)))
        {
            $parent = 0;
            if($request->get('start_id') == -1)
                $parent = User::where('roles_id', 1)->first();
            else
                $parent = User::find($request->get('start_id'));

            $parent_children = $this->get_children($parent->id, $year_month);

            if($request->get('start_id') == -1)
                $result = [
                    'id' => $parent->id,
                    'text' => $parent->full_name.'<br><br>',
                    'children' => $parent_children
                ];
            else
            {
                $parent_state = UserStateHistories::where('users_id', $parent->id)->where('year_month', $year_month)->orderByDesc('year_month')->first();
                if($parent_state != null)
                    $result = [
                        'id' => $parent->id,
                        'text' => $this->text_data($parent, $parent_state),
                        'children' => $parent_children
                    ];
                else
                {
                    $data = [];
                    if ($mode_only_structure)
                    {
                        $points = UserPoint::where('users_id', $parent->id)->where('year_month', $year_month)->first();
                        $structure = UserStructure::where('users_id', $parent->id)->where('year_month', $year_month)->first();

                        $data[0] = ($structure != null) ? $structure->structure_points : 0;
                        $data[1] = ($structure != null) ? $structure->structure_points : 0;
                        $data[2] = $points == null ? 0 : ($points != null) ? $points->personal_points : 0;
                    }
                    else
                        $data = $this->get_structure($parent, $year_month);

                    $group_points = $data[0]; $structure_points = $data[1];

                    $user_point = UserPoint::where('users_id', $parent->id)->where('year_month', $year_month)->first();

                    $result = [
                        'id' => $parent->id,
                        'text' => $this->text_data($parent, null, $group_points, $structure_points, ($user_point != null ? $user_point : (isset($data[2]) ? $data[2] : 0)), $mode_only_structure),
                        'children' => $parent_children
                    ];
                }
            }
        }
        else
        {

            $parent = User::find($request->get('id', null));
            $parent_state = UserStateHistories::where('users_id', $parent->id)->where('year_month', $year_month)->orderByDesc('year_month')->first();

            $parent_children = $this->get_children($parent->id, $year_month);

            if($parent_state != null)
            {
                $result = [
                    'id' => $parent->id,
                    'text' => $this->text_data($parent, $parent_state),
                    'children' => $parent_children
                ];
            }
            else
            {
                $data = [];
                if ($mode_only_structure)
                {
                    $points = UserPoint::where('users_id', $parent->id)->where('year_month', $year_month)->first();
                    $structure = UserStructure::where('users_id', $parent->id)->where('year_month', $year_month)->first();
                    $data[0] = $structure->structure_points;
                    $data[1] = $structure->structure_points;
                    $data[2] = $points == null ? 0 : $points->personal_points;
                }
                else
                    $data = $this->get_structure($parent, $year_month);
                $group_points = $data[0]; $structure_points = $data[1];

//                $user_point = UserPoint::where('users_id', $parent->id)->where('year_month', $year_month)->first();
//                if($user_point != null)
//                    $group_points += $user_point->personal_points;


                $result = [
                    'id' => $parent->id,
                    'text' => $this->text_data($parent, null, $group_points, $structure_points, isset($data[2]) ? $data[2] : 0, $mode_only_structure),
                    'children' => $parent_children
                ];
            }
        }
        return response()->json($result);
    }

    public function get_structure($parent, $year_month)
    {
        $group_points = 0; $structure_points = 0;
        if(User::where('parent_id', $parent->id)->count() > 0)
            foreach (User::where('parent_id', $parent->id)->get() as $user)
            {
                $state = UserStateHistories::where('users_id', $user->id)
                    ->where('year_month', $year_month)
                    ->first();
                if($state != null)
                {
                    if($state->users_titles_id < 9)
                        $group_points += $state->group_points;
                    $structure_points += $state->structure_points;
                }
                else
                {
                    $data = $this->get_structure($user, $year_month);
                    $group_points += $data[0]; $structure_points += $data[1];
                }
            }
        else {
            $state = UserPoint::where('users_id', $parent->id)->where('year_month', $year_month)->first();
            if($state != null) {
                $group_points = $state->personal_points;
                $structure_points = $state->personal_points;
            }
        }

        return [$group_points, $structure_points];
    }

    public function text_data($user, $state = null, $group_points = null, $structure_points = null, $points = null, $only_structure = false)
    {
        if ($state != null) {
            $money = ($state->personal_bonus + $state->step_bonus + $state->level_bonus + $state->director_bonus) * 4000;
            return "
                 <span class='distributor_name' style='color:black; font-size: 1.05em'><b>#" . $user->id."</b> ". $user->full_name . "<span class='distributor_title active_dt'> (" . $state->title->name . ")</span></span>
                 <div class='d-flex flex-column'>
                    <span><b>Зарплата:</b> " . number_format($money, 0) . " сум</span>
                    <span><b>Личный объем:</b> " . $state->personal_points . " б.</span>
                    <span><b>НЛО:</b> " . ($user->last_user_point() != null ? $user->last_user_point()->accumulative_personal_points : 0) . " б.</span>
                 </div>
                 <b>Групповой объем:</b> " . $state->group_points . "<br>
                 <b>Структурный объем:</b> " . $state->structure_points . "<br>
                 <b>Регистрация:</b> " . mb_substr($user->created_at, 0, 10) . "(ГГ-ММ-ДД)<br>
                 <br>
            ";
        } elseif ($state == null && $only_structure)
        {
            if ($points instanceof UserPoint)
                $points = $points->personal_points;
            return "
                 <b class='distributor_name'  style='color:black; font-size: 1.05em'><b>#" . $user->id."</b> ". $user->full_name."<span class='distributor_title'> (Данные за текущий месяц)</span></b><br>
                 <b class='text-primary-purple'>Личный объем: </b> <span class='text-danger bold' style='font-size: 1.15em; font-weight: bold'>".$points."</span> б.<br>
                 <b class='text-primary-purple'>НЛО: </b> <span class='text-danger bold' style='font-size: 1.15em; font-weight: bold'>".($user->last_user_point() != null ? $user->last_user_point()->accumulative_personal_points : 0)."</span> б.<br>
                 <b class='text-primary-purple'>Групповой объем: </b> <span class='text-danger bold' style='font-size: 1.15em; font-weight: bold'>".$group_points."</span> б.<br>
                 <b class='text-primary-purple'>Регистрация: </b> <span class='text-danger bold' style='font-size: 1.15em; font-weight: bold'>".mb_substr($user->created_at, 0, 10)."</span><br>
                 <br>
            ";
        }
        return "
                 <div class='distributor_name'  style='color:black; font-size: 1.05em'><b>#" . $user->id."</b> ". $user->full_name."<span class='distributor_title'> (Звание Отсутствует)</span></div>
                 <div class='d-flex '>     
                    <span>(Дистрибьютор не получил(а) зарплату)</span>
                 </div>
                 ".($points == null ? '' : '<b>Личный объем:</b>'.$points->personal_points.'<br>')."
                 <b>НЛО:</b> ".($user->last_user_point() != null ? $user->last_user_point()->accumulative_personal_points : 0)."<br>
                 <b>Групповой объем:</b> ".$group_points."<br>
                 <b>Структурный объем:</b> ".$structure_points."<br>
                 <b>Регистрация:</b> " . mb_substr($user->created_at, 0, 10) . "(ГГ-ММ-ДД)<br>
                 <br>
            ";

    }



}
