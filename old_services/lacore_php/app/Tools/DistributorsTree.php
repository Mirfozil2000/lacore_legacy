<?php
/**
 * Created by PhpStorm.
 * User: fello
 * Date: 07.02.2019
 * Time: 14:16
 */

namespace App\Tools;


use App\Facades\YearMonth;
use App\Http\Controllers\Admin\SalaryController;
use App\Models\MarketingPlan\BaseBonus;
use App\Models\MarketingPlan\DirectorBonus;
use App\Models\MarketingPlan\Qualification;
use App\Models\Salary\SalaryCalculate;
use App\Models\UserStateHistories;
use App\Models\UserStructure;
use App\Models\UserTitle;
use App\User;

class DistributorsTree
{
    private $distributors = [];     // Все дистрибьюторы в дереве
    private $main_root;             // Корень дерева - Администратор
    private $main_line = [];        // Первая линия после Администратора
    private $leaves = [];           // Листья дерева
    private $active_tree_size = 0;  // Количество активных дистрибьюторов
    private $base_bonus = [];       // Базовый бонус из БД
    private $director_bonus = [];   // Директорский бонус из БД
    private $find_flag = false;
    private $active_group_points = [];

    public function print_admin()
    {
        dump($this->main_root);
    }

    public function __construct(User $user, $year_month = null, $mode = null)
    {
        if($year_month != null)
            User::set_salary_year_month($year_month);
        /*
         * Выгружаем все базовые бонусы
         */
        $base_bonus = BaseBonus::get();
        foreach ($base_bonus as $bonus)
            $this->base_bonus[$bonus->titles_id] = $bonus;
        /*
         * Выгружаем все директорские бонусы + уровневые
         */
        $director_bonus = DirectorBonus::with('level_bonus')->get();
        foreach ($director_bonus as $bonus)
            $this->director_bonus[$bonus->titles_id] = $bonus;
        /*
         * Нулевой бонус (для кандидатов)
         */
        $zero_bonus = new \stdClass();
        $zero_bonus->{'step_percent'} = 0;
        $zero_bonus->{'first_level_percent'} = 0;
        $zero_bonus->{'second_level_percent'} = 0;
        $zero_bonus->{'third_level_percent'} = 0;
        $this->base_bonus[0] = $zero_bonus;
        $this->base_bonus[1] = $zero_bonus;

        $root = new DistributorStructure($user);
        $this->main_root = $root;
        $this->main_line = $root->children();

        $this->load_distributors($root);
        /*
         * Удаляем неактивные листья, рекурсивно идет вверх
         */
        $this->remove_dead_leaves($root);
        /*
         * Добавляем новые листья
         */
        $this->add_leaves($root);
        /*
        * Считаем структуру всем дистрибьюторам
        */
        $this->calculate_structure_points($root);

        if($mode == null)
        {
            /*
            * Считаем все звания
            */
            $this->calculate_all_titles($root);
            /*
             * Считаем зарплату дистрибьюторам
             */
            $this->calculate_salary($root);
        }
    }


    /*
     * Сохраняем значение структуры за этот месяц
     */
    public function save_structure_points_for_tree()
    {
        UserStructure::where('year_month', '<=', User::get_salary_year_month())->delete();
        foreach ($this->distributors as $distributor)
        {
            UserStructure::create([
                'year_month' => User::get_salary_year_month(),
                'users_id' => $distributor->id(),
                'structure_points' => $distributor->get_group_points(),
            ]);
        }
    }


    /*
     * Считаем зарплату всей сети
     */
    public function get_all_salary()
    {
        echo "<table border='1'>";
        $salary = 0;
        foreach ($this->distributors as $distributor)
        {
            if($distributor->get_salary() > 1)
            {
                echo "<tr>";
                echo "<td>".$distributor->get_name()."</td>";
                echo "<td>".UserTitle::find($distributor->get_level())->name."</td>";
                echo "<td style='background: gray; color:white; font-size: 1.1em;'> ".$distributor->get_group_points()."</td>";
                echo "<td style='background: gray; color:white; font-size: 1.1em;'> ".$distributor->get_structure_points()."</td>";
                echo "<td style='background: green; color:white; font-size: 1.1em;'> ".number_format($distributor->get_salary(), 0)."</td>";
                echo "</tr>";

            }
            $salary += $distributor->get_salary();
        }
        echo "</table>";
        return $salary;
    }

    /*
     * Сохраняем результат в базу данных
     */
    public function save_data()
    {
        SalaryCalculate::create([
            'calculate' => true,
            'year_month' => User::get_salary_year_month(),
        ]);
        $salary = 0;
        foreach ($this->distributors as $distributor)
        {
            if($distributor->get_salary() > 0)
            {
                UserStateHistories::create([
                    'year_month' => User::get_salary_year_month(),
                    'users_id'   => $distributor->id(),
                    'users_titles_id' => $distributor->get_level(),
                    'personal_points' => $distributor->get_personal_points(),
                    'structure_points' => $distributor->get_structure_points(),
                    'group_points'     => $distributor->get_group_points(),
                    'personal_bonus' => $distributor->get_personal_points_bonus(),
                    'step_bonus' => $distributor->get_step_bonus(),
                    'level_bonus' => $distributor->get_level_bonus(),
                    'director_bonus' => $distributor->get_director_money_bonus()/4000,
                ]);
                $salary += $distributor->get_salary();
                $db_user = User::find($distributor->id());
                $db_user->last_titles_year_month = User::get_salary_year_month();
                $db_user->last_titles = $distributor->get_level();
                if($db_user->max_titles < $distributor->get_level())
                    $db_user->max_titles = $distributor->get_level();
                $db_user->save();
            }
        }
        return $salary;
    }

    /*
     * Получаем дистрибьютора по ID
     */
    public function get_distributor_by_id($id)
    {
        return isset($this->distributors[md5($id)]) ? $this->distributors[md5($id)] : null;
    }

    /*
     * Получаем дистрибьютора по имени
     */
    public function get_distributor_by_name($name)
    {
        foreach ($this->distributors as $distributor)
            if($distributor->get_name() == $name)
                return $distributor;
        return null;
    }

    /*
     * Считаем каждому дистрибьютору РО, СО
     * ЛО уже посчитаны
     */
    public function calculate_structure_points(DistributorStructure $user)
    {
        $sum = $user->get_personal_points();
        if ($user->has_children())
            foreach ($user->children() as $child)
                $sum += $this->calculate_structure_points($child);

        $user->set_structure_points($sum);
        $user->set_group_points($sum);
        return $sum;
    }

    /*
     * Устанавливаем всем роли
     */
    public function calculate_all_titles(DistributorStructure $user)
    {
        $personal_points = $user->get_personal_points();
        if ($user->get_accumulative_personal_points() > $personal_points)
            $personal_points = $user->get_accumulative_personal_points();
        $result = [];
        $group_points = $user->get_personal_points();
        $structure_points = $user->get_structure_points();
        if ($user->has_children())
            foreach ($user->children() as $child) {
                $result = $this->calculate_all_titles($child);
                if ($child->get_level() < 9)
                    $group_points += $result['group_points'];
            }
        else
            $group_points = $user->get_group_points();


        //РО и СО равны
        if ($group_points < 4000 && $structure_points < 4000) {
            foreach (Qualification::where('users_id', $user->id())->get() as $qualification)
                $qualification->delete();
            $db_user = User::find($user->id());
            $db_user->qualification = false;
            $db_user->save();

            $base_titles = BaseBonus::get();
            //Уровни
            $base_level_max = 0;
            $alternative_level_max = 0;
            foreach ($base_titles as $title) {
                if ($personal_points >= $title->need_base_personal_points && $group_points >= $title->need_base_group_points)
                    if ($base_level_max < $title->titles_id)
                        $base_level_max = $title->titles_id;

                if ($group_points >= $title->need_alternative_group_points && $title->has_alternative)
                    if ($alternative_level_max < $title->titles_id)
                        $base_level_max = $title->titles_id;
            }
            if (max($alternative_level_max, $base_level_max) == 0 && $user->get_personal_points() > 0)
                $user->set_level(1);
            else
                $user->set_level(max($alternative_level_max, $base_level_max));
            return ['group_points' => $group_points, 'structure_points' => $structure_points];
        } else {
            $count_top_manager = 0; $count_regional_director = 0; $count_gold_director = 0;
            //Директорские значения
            foreach ($user->children() as $child)
            {
                if ($child->get_level() >= 9)
                    $count_top_manager++;
                if ($child->get_level() >= 14)
                    $count_regional_director++;
                if ($child->get_level() >= 16)
                    $count_gold_director++;
            }
            //VIP статусы, ищем в глубину РД
            if($user->get_structure_points() >= 100000)
                foreach ($user->children() as $child)
                {
                    $this->deep_search($child);
                    if($child->get_level() < 14 && $this->find_flag == true)
                        $count_regional_director++;
                    $this->find_flag = false;
                }
            $user->count_top_manager = $count_top_manager;
            $user->set_group_points($group_points);
            $db_user = User::find($user->id());
            if ($count_top_manager == 0)
            {
                $user->set_level(9);
                $this->remove_qualification($user, $db_user);
            }
            else
            {
                //Считаем по обычным параметрам
                $max_level = $this->max_director_level($count_top_manager, $count_regional_director, $count_gold_director, $group_points, $structure_points);
                if($max_level == 0)
                {
                    $user->set_level(9);
                    $this->remove_qualification($user, $db_user);
                }
                else
                {
                    $previous_level = UserStateHistories::where('users_id', $user->id())->where('year_month', YearMonth::previous(2))->first();
                    //Работал ли в прошлом месяце
                    if($previous_level != null)
                    {
                        //Квалификация идет у пользователя
                        if($user->is_qualification() == true)
                        {
                            //Началась квалификация на Директора 1-4
                            if($user->get_qualification_title() >= 10 && $user->get_qualification_title() <= 13)
                            {
                                //Если система дала уровень выше Директора 1-го ранга
                                if($max_level > 10)
                                {
                                    $user->set_level(($max_level > 13) ? 13 : $max_level);
                                    $qualification = Qualification::where('users_id', $user->id())->orderByDesc('id')->first();
                                    $qualification->goal += 1; $qualification->save();

                                    if($user->qualification_stage() == 2)
                                    {
                                        $qualification->delete();
                                        $db_user->max_titles = ($max_level > 13 ? 13 : $max_level);
                                        $db_user->qualification = false;
                                        $db_user->save();
                                    }
                                } //Если дала уровень 10 и меньше (тут уже 0)
                                else if($max_level <= 10)
                                {
                                    //Если два месяца квалификации прошли
                                    if($user->qualification_stage() == 2)
                                        $max_level = $this->max_director_level($count_top_manager, $count_regional_director, $count_gold_director, $group_points, $structure_points, false);
                                    if ($max_level >= 10)
                                    {
                                        //Подтвердил уровень Директора 1-го ранга,
                                        $user->set_level(10);
                                        $qualification = Qualification::where('users_id', $user->id())->orderByDesc('id')->first();
                                        $qualification->goal += 1; $qualification->save();

                                        if($user->qualification_stage() == 2)
                                        {
                                            $qualification->delete();
                                            $db_user->max_titles = 10;
                                            $db_user->qualification = false;
                                            $db_user->save();
                                        }
                                    }
                                    else
                                    {
                                        $user->set_level(9);
                                        $this->remove_qualification($user, $db_user);
                                    }
                                }
                            }
                            elseif($user->get_qualification_title() > 13)
                            {
                                if($user->qualification_stage() == 2)
                                    $max_level = $this->max_director_level($count_top_manager, $count_regional_director, $count_gold_director, $group_points, $structure_points, false);

                                if($max_level >= $user->get_qualification_title())
                                {
                                    $user->set_level($user->get_qualification_title());
                                    $qualification = Qualification::where('users_id', $user->id())->orderByDesc('id')->first();
                                    $qualification->goal += 1; $qualification->save();

                                    if($user->qualification_stage() == 2)
                                    {
                                        $qualification->delete();
                                        $db_user->max_titles = $user->get_qualification_title();
                                        $db_user->qualification = false;
                                        $db_user->save();
                                    }
                                }
                                elseif($max_level < $user->get_qualification_title())
                                {
                                    $max_level = $this->max_director_level($count_top_manager, $count_regional_director, $count_gold_director, $group_points, $structure_points, false);
                                    $user->set_level($max_level);
                                    $this->remove_qualification($user, $db_user);
                                }
                            }
                        }
                        else //Если не идет квалификация
                        {
                            $max_level_min = $max_level;
                            $max_level = $this->max_director_level($count_top_manager, $count_regional_director, $count_gold_director, $group_points, $structure_points, false);

                            if($max_level_min > $max_level)
                                $max_level = $max_level_min;
                            //Если новый уровень больше, чем на квалификацию
                            if($max_level > $user->get_max_titles())
                            {
                                $user->set_level($max_level);
                                $db_user->qualification = true;
                                if($db_user->max_titles < $max_level)
                                    $db_user->max_titles = $max_level;


                                if(Qualification::where('users_id', $user->id())
                                    ->where('year_month_start', YearMonth::previous())
                                    ->where('year_month_end', YearMonth::qa_end())
                                    ->where('goal', 1)->count() == 0)
                                {
                                    Qualification::create([
                                        'users_id' => $user->id(),
                                        'titles_id' => $max_level,
                                        'year_month_start' => YearMonth::previous(),
                                        'year_month_end' => YearMonth::qa_end(),
                                        'goal' => 1,
                                    ]);
                                    $user->set_start_qualification(true);
                                    $db_user->qualification = true;
                                }
                                $db_user->save();
                            }
                            else
                            {
                                //Если же нет, устанавливаем его (С МАКСИМАЛЬНЫМ РО по МП)
                                $max_level = $this->max_director_level($count_top_manager, $count_regional_director, $count_gold_director, $group_points, $structure_points, false);
                                if($max_level == 0)
                                    $user->set_level(9);
                                else
                                    $user->set_level($max_level);
                            }
                        }
                    }
                    else //Не работал
                    {
                        //Удаляем все квалификации (ибо пропустил месяц и уже поздно)
                        foreach (Qualification::where('users_id', $user->id()) as $qualification)
                            $qualification->delete();
                        $db_user->qualification = false;
                        $db_user->save();
                        //Если новый уровень больше, чем Максимальный реальный уровень
                        //Запускаем квалификацию
                        if($max_level > $user->get_max_titles())
                        {
                            $user->set_level($max_level);
                            $db_user->qualification = true;
                            if($db_user->max_titles < $max_level)
                                $db_user->max_titles = $max_level;

                            if( !($user->get_max_level() >= 10 && $user->get_max_level() <= 13 && $max_level >= 10 && $max_level) )
                            {
                                if(Qualification::where('users_id', $user->id())
                                        ->where('year_month_start', YearMonth::previous())
                                        ->where('year_month_end', YearMonth::qa_end())
                                        ->where('goal', 1)->count() == 0)
                                    Qualification::create([
                                        'users_id' => $user->id(),
                                        'titles_id' => $max_level,
                                        'year_month_start' => YearMonth::previous(),
                                        'year_month_end' => YearMonth::qa_end(),
                                        'goal' => 1,
                                    ]);
                                $db_user->save();
                                $user->set_start_qualification(true);
                            }
                        }
                        else
                        {
                            //Если же нет, устанавливаем его (С МАКСИМАЛЬНЫМ РО по МП)
                            $max_level = $this->max_director_level($count_top_manager, $count_regional_director, $count_gold_director, $group_points, $structure_points, false);
                            if($max_level == 0)
                                $user->set_level(9);
                            else
                                $user->set_level($max_level);
                        }
                    }
                }
            }
            return ['group_points' => ($user->get_level() >= 9) ? 0 : $group_points, 'structure_points' => $structure_points];
        }
    }

    /*
     * Снимаем с квалификации
     */
    public function remove_qualification(DistributorStructure $user, User $db_user)
    {
        foreach (Qualification::where('users_id', $user->id())->get() as $qualification)
            $qualification->delete();
        $db_user->qualification = false;
        $db_user->save();
    }

    /*
     * Перебор директорских бонусов
     */
    public function max_director_level($count_top_manager, $count_regional_director, $count_gold_director, $group_points, $structure_points, $min = true)
    {
        $max_level = 0;
        foreach ($this->director_bonus as $director_bonus) {
            if (
                ((
                        $director_bonus->need_top_manager <= $count_top_manager &&
                        $director_bonus->need_regional_director <= $count_regional_director &&
                        $director_bonus->need_gold_director <= $count_gold_director
                    )
                    ||
                    (
                        $director_bonus->need_alternative_top_manager <= $count_top_manager &&
                        $director_bonus->need_alternative_regional_director <= $count_regional_director &&
                        $director_bonus->need_alternative_gold_director <= $count_gold_director
                    ))
                &&
                (
                    ($min == true && $group_points >= $director_bonus->need_group_points && $structure_points >= $director_bonus->need_structure_points)
                    ||
                    ($min == false && $group_points >= $director_bonus->need_final_group_points && $structure_points >= $director_bonus->need_final_structure_points)
                )

            ) {

                if ($max_level < $director_bonus->titles_id)
                    $max_level = $director_bonus->titles_id;
            }
        }
        return $max_level;
    }

    /*
     * Ищем в глубину РД
     */
    public function deep_search(DistributorStructure $user)
    {
        if($user->get_level() >= 14)
            $this->find_flag = true;
        else
        {
            foreach ($user->children() as $child)
                $this->deep_search($child);
        }
    }

    /*
     * Шаговый бонус с ножки
     */
    public function calculate_step_bonus($children, $parent_level, $id=null)
    {
        foreach ($children as $child)
        {
            $group_points = 0;
            $child_level = ($child->get_level() > 9) ? 9 : $child->get_level();

            if( $child_level < $parent_level && !$child->is_level_compression())
                $group_points = $this->calculate_active_step_bonus($child, $parent_level, null);
            elseif($child->is_compression() && $child->has_children())
                $this->calculate_step_bonus($child->children(), $parent_level);
            else
                continue;
            if($group_points > 0)
                $this->active_group_points[] = [
                    'distributor' => $child,
                    'active_group_points' => $group_points,
                ];
        }
    }

    /*
     * Дополнительная глубина для шагового бонуса
     */
    public function calculate_active_step_bonus(DistributorStructure $user, $parent_level, $level)
    {
        $group_points = $user->get_personal_points();
        if($level == null)
            $level = ($user->get_level() > 9) ? 9 : $user->get_level();

        foreach ($user->children() as $child)
        {
            if($child->get_level() < $parent_level)
            {
                if($child->is_level_compression() || $child->get_level() <= $level)
                    $group_points += $this->calculate_active_step_bonus($child, $parent_level, $level);
                elseif(!$child->is_level_compression() && $child->get_level() > $level)
                    $this->calculate_step_bonus([$child], $parent_level);
            }
        }
        return $group_points;
    }

    /*
     * Считаем зарплату
     */
    public function calculate_salary(DistributorStructure $user)
    {
        if($user->has_children())
            foreach ($user->children() as $child)
                $this->calculate_salary($child);
        $step_bonus = 0; $level_bonus = 0;
        $my_bonus = ($user->get_level() >= 9) ?
            $this->base_bonus[9] : $this->base_bonus[$user->get_level()];

        /*
         * Alternative step bonus
         */
        if(!$user->is_compression())
        {
            $this->active_group_points = [];
            $this->calculate_step_bonus($user->children(), ($user->get_level() > 9) ? 9 : $user->get_level(), $user->id());
            foreach ($this->active_group_points as $data)
            {
                $child_percent = $this->base_bonus[$data['distributor']->get_level()];
                $tmp_bonus = ($data['active_group_points']*($my_bonus->step_percent - $child_percent->step_percent))/100;
                if($tmp_bonus > 0)
                    $step_bonus += $tmp_bonus;
            }
            $this->active_group_points = [];
        }

        $child_level_bonus_first_line = $this->deep_get_level_bonus($user);
        $child_level_bonus_second_line = [];
        $child_level_bonus_third_line  = [];

        foreach ($child_level_bonus_first_line as $child)
        {
            $data = $this->deep_get_level_bonus($child);
            foreach ($data as $distributor)
                $child_level_bonus_second_line[] = $distributor;
        }
        foreach ($child_level_bonus_second_line as $child)
        {
            $data = $this->deep_get_level_bonus($child);
            foreach ($data as $distributor)
                $child_level_bonus_third_line[] = $distributor;
        }

        foreach ($child_level_bonus_first_line as $child)
        {
            $level_bonus += ($child->get_personal_points()*$my_bonus->first_level_percent)/100;
        }
        foreach ($child_level_bonus_second_line as $child)
        {
            $level_bonus += ($child->get_personal_points()*$my_bonus->second_level_percent)/100;
        }
        foreach ($child_level_bonus_third_line as $child)
        {
            $level_bonus += ($child->get_personal_points()*$my_bonus->third_level_percent)/100;
        }
        /*
         * Если директор, то считаем зарплатный бонус
         */
        if($user->get_level() > 9 && $user->is_level_compression() == false && $user->is_compression() == false)
        {
            $salary_bonus = [];
            for($i = 0; $i < 8; $i++)
            {
                if($i == 0)
                    $level_salary = $this->deep_get_salary_bonus($user, true);
                else
                {
                    $level_salary = [];
                    foreach ($salary_bonus[$i-1] as $child)
                    {
                        $data = $this->deep_get_salary_bonus($child['child'], $child['first_line']);
                        foreach ($data as $distributor)
                        {
                            $level_salary[] = $distributor;
                        }
                    }
                }
                $salary_bonus[$i] = $level_salary;
            }

            $percent_bonus = []; $my_director_level = [];
            if($user->get_level() >= 17)
            {
                if( ($user->is_qualification() && $user->qualification_stage() == 2) || !$user->is_qualification())
                    $my_director_level = $this->director_bonus[$user->get_level()]->level_bonus;
                elseif($user->is_qualification() && $user->qualification_stage() < 2)
                    $my_director_level = $this->director_bonus[$user->get_level()-1]->level_bonus;
            }
            else
                $my_director_level = $this->director_bonus[$user->get_level()]->level_bonus;

            foreach ($my_director_level as $level)
            {
                $percent_bonus[$level->level] = $level->percent;
            }
            $director_money = 0;
            foreach ($salary_bonus as $level=>$distributors)
            {
                $sum = 0;
                foreach ($distributors as $distributor)
                {
                    if($distributor['first_line'] || $level+1 > 1)
                        $sum += $distributor['child']->get_salary();
                    else
                        $sum += ($distributor['child']->get_salary()/2);
                }

                if(!isset($percent_bonus[$level+1]))
                    break;
                $director_money += ($sum*$percent_bonus[$level+1])/100;
            }
            $user->set_director_money_bonus($director_money);
        }

        $user->set_step_bonus($step_bonus);
        $user->set_level_bonus($level_bonus);
        $user->set_personal_points_bonus(($user->get_personal_points()*$my_bonus->step_percent)/100);

        if($user->get_level() <= 9 && $user->is_compression() == false && $user->is_level_compression() == false)
        {
            $user->set_salary(
                ($user->get_step_bonus()+
                $user->get_personal_points_bonus()+
                $user->get_level_bonus())*4000
            );
        }
        else if($user->get_level() > 9 && $user->is_compression() == false && $user->is_level_compression() == false)
        {
            $user->set_salary(
                (($user->get_step_bonus()+
                    $user->get_personal_points_bonus()+
                    $user->get_level_bonus())*4000) + $user->get_director_money_bonus()
            );
        }
    }

    /*
     * Уровневая зарплата
     */
    public function deep_get_salary_bonus(DistributorStructure $user, $first_line = true)
    {
        $children = [];
        foreach ($user->children() as $child)
            if($child->get_salary() > 1e-2 && $child->is_level_compression() == false)
                $children[] = [
                    'child' => $child,
                    'first_line' => $first_line,
                ];
            else
            {
                $data = $this->deep_get_salary_bonus($child, false);
                foreach ($data as $distributor)
                    $children[] = [
                        'child' => $distributor['child'],
                        'first_line' => false,
                    ];
            }
        return $children;
    }

    /*
     * Уровневый бонус
     */
    public function deep_get_level_bonus(DistributorStructure $user)
    {
        $children = [];
        foreach ($user->children() as $child)
            if($child->is_level_compression() == false)
                $children[] = $child;
            else
            {
                $data = $this->deep_get_level_bonus($child);
                foreach ($data as $distributor)
                    $children[] = $distributor;
            }
        return $children;
    }

    /*
     * Загружаем дистрибьюторов в массив
     * Считаем количество активных дистрибьюторов (ЛО > 0)
     */
    private function load_distributors(DistributorStructure $user)
    {
        if($user->has_children())
            foreach ($user->children() as $child)
                $this->load_distributors($child);
        $this->distributors[md5($user->id())] = $user;
        if($user->is_active() && $user->is_level_compression() == false)
            $this->active_tree_size++;
    }

    /*
     * Находим все листья дерева
     */
    private function add_leaves(DistributorStructure $user)
    {
        if($user->has_children() == false)
        {
            $this->leaves[md5($user->id())] = $user;
            return 1;
        }

        foreach ($user->children() as $child)
            $this->add_leaves($child);
    }

    /*
     * Возвращаем массив с листьями
     */
    public function get_leaves()
    {
        return $this->leaves;
    }

    /*
     * Удаляем мертвые листья рекурсивно
     */
    public function remove_dead_leaves(DistributorStructure $user)
    {
        if($user->has_children() == true)
        {
            foreach ($user->children() as $child)
                $this->remove_dead_leaves($child);
        }
        if( ($user->is_active() == false || $user->is_level_compression() == true ) && $user->has_children() == false && $user->get_personal_points() < 0.3)
        {
            unset($this->distributors[md5($user->id())]);
            $parent = $this->distributors[md5($user->get_parent_id())];
            $parent->remove_child($user->id());
            if(count($parent->children()) == 0)
                $parent->set_child_status(false);
        }
    }

    /*
     * Возвращаем размер дерева
     */
    public function size()
    {
        return count($this->distributors);
    }

    /*
     * Возвращаем количество активных дистрибьюторов в дереве
     */
    public function size_active()
    {
        return $this->active_tree_size;
    }
}