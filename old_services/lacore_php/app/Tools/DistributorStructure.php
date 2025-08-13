<?php
/**
 * Created by PhpStorm.
 * User: fello
 * Date: 07.02.2019
 * Time: 14:13
 */

namespace App\Tools;


use App\Facades\YearMonth;
use App\Models\MarketingPlan\Qualification;
use App\Models\UserPoint;
use App\Models\UserStateHistories;
use App\User;

class DistributorStructure
{
    private $personal_points              = 0;
    private $accumulative_personal_points = 0;
    private $structure_points = 0;
    private $group_points = 0;
    private $level = 0;
    private $is_director = false;

    private $children                     = [];
    private $has_children = true;

    private $compression = false;
    private $level_compression = false;

    private $is_active = 0;
    private $full_name;
    private $id;
    private $parent_id;
    private $step_bonus = 0;
    private $level_bonus = 0;
    private $director_money_bonus = 0;
    private $personal_points_bonus;
    private $max_titles = 0;
    private $max_level  = 0;
    private $start_qualification = false;
    private $qualification = false;
    private $qualification_stage = 0;
    private $qualification_title = 0;
    public  $count_top_manager = 0;
    private $salary = 0;
    public  $active_group_points = 0;
    private $director_points_bonus = 0;

    /*
     * Меняем флаг квалификации
     */
    public function set_start_qualification($flag)
    {
        $this->start_qualification = $flag;
    }

    public function set_director_points_bonus($points)
    {
        $this->director_points_bonus += $points;
    }

    public function get_director_points_bonus()
    {
        return $this->director_points_bonus;
    }

    /*
     * Получаем значение на квалификацию
     */
    public function get_start_qualification()
    {
        return $this->start_qualification;
    }

    /*
     * Полное имя дистрибьютора
     */
    public function get_name()
    {
        return $this->full_name;
    }

    /*
     * Получаем зарплату
     */
    public function get_salary()
    {
        return $this->salary;
    }

    /*
     * Меняем зарплату
     */
    public function set_salary($salary)
    {
        $this->salary = $salary;
    }

    /*
     * Получаем уровнейвый бонус
     */
    public function get_level_bonus()
    {
        return $this->level_bonus;
    }

    /*
     * Меняем Уровневый бонус
     */
    public function set_level_bonus($bonus)
    {
        $this->level_bonus = $bonus;
    }

    /*
     * Получаем персольный бонус с ЛО
     */
    public function get_personal_points_bonus()
    {
        return $this->personal_points_bonus;
    }

    /*
     * Меняем персональный бонус с ЛО
     */
    public function set_personal_points_bonus($bonus)
    {
        $this->personal_points_bonus = $bonus;
    }

    /*
     * Получаем шаговый бонус
     */
    public function get_step_bonus()
    {
        return $this->step_bonus;
    }

    /*
     * Получаем Реально Квалификационный статус
     */
    public function get_max_titles()
    {
        return $this->max_titles;
    }

    /*
     * Получаем максимальный уровень (может быть, дистрибьютор был им всего 1 месяц)
     */
    public function get_max_level()
    {
        return $this->max_level;
    }

    /*
     * Находится ли дистрибьютор на квалификации
     */
    public function is_qualification()
    {
        return $this->qualification;
    }

    /*
     * Стадия квалификации (1 - прошел один месяц, 2 -> прошло 2 месяца, значит считаем по максимальному Маркетингу)
     */
    public function qualification_stage()
    {
        return $this->qualification_stage;
    }

    /*
     * Звание квалификации
     */
    public function get_qualification_title()
    {
        return $this->qualification_title;
    }


    /*
     * Меняем шаговый бонус
     */
    public function set_step_bonus($bonus)
    {
        return $this->step_bonus = $bonus;
    }

    public function __construct(User $user)
    {
        $this->full_name = $user->full_name;
        $points = $user->user_point;
        $this->personal_points              = (double) ( ($points == null) ? 0 : $points->personal_points );
        $this->accumulative_personal_points = (double) ( ($points == null) ? 0 : $points->accumulative_personal_points);
        $this->is_active = $user->is_active;
        $this->compression = ($points == null) ? true : ($points->personal_points < 70) ? true : false;
        $this->level_compression = ($points == null) ? true : false;
        $this->id = $user->id;

        /*
         * Находим максимальный уровень, который прошел квалификацию (3 месяца подряд)
         */

        $this->max_titles = UserStateHistories::where('users_id', $user->id)->where('year_month', '>=', YearMonth::dates_range(36, 0, 1)[0])->max('users_titles_id');
        $this->max_level  = UserStateHistories::where('users_id', $user->id)->max('users_titles_id');

        if($user->qualification == 1)
        {
            $this->qualification = true;
            $user_qualification = Qualification::where('users_id', $user->id)->orderByDesc('id')->first();
            if($user_qualification == null)
            {
                $this->qualification = false;
                $user->qualification = false;
                $user->save();
            }
            else
            {
                $this->qualification_stage = $user_qualification->goal;
                $this->qualification_title = $user_qualification->titles_id;
            }
        }

        $this->add_children(User::with('user_point')->where('parent_id', $user->id)->get());
    }

    /*
     * Добавляем детей (Рекурсивный алгоритм обхода дерева в глубину)
     */
    public function add_children($users)
    {
        if(count($users) == 0)
        {
            $this->has_children = false;
            return 0;
        }

        foreach ($users as $user)
        {
            $child = new DistributorStructure($user);
            $child->set_parent($this->id);
            $this->children[md5($user->id)] = $child;
        }

        return 0;
    }


    /*
     * Возвращает ЛО (Личный Объем)
     */
    public function get_personal_points()
    {
        return $this->personal_points;
    }

    /*
     * Устанавливаем зараплату
     */
    public function set_director_money_bonus($money)
    {
        $this->director_money_bonus = $money;
    }

    public function get_director_money_bonus()
    {
        return $this->director_money_bonus;
    }

    /*
     * Возвращаем СО (Структурный Объем)
     */
    public function get_structure_points()
    {
        return $this->structure_points;
    }

    /*
     * Возвращаем РО (Групповой объем)
     */
    public function get_group_points()
    {
        return $this->group_points;
    }

    /*
     * Директор ли дистристрибьютор
     */
    public function is_director()
    {
        return $this->is_director;
    }

    /*
     * Возвращает ID Уровня
     */
    public function get_level()
    {
        return $this->level;
    }

    /*
     * Меняем уровень
     */
    public function set_level($titles_id)
    {
        $this->level = $titles_id;
    }

    /*
     * Возвращает НЛО (Накопительный Личный Объем)
     */
    public function get_accumulative_personal_points()
    {
        return $this->accumulative_personal_points;
    }

    /*
     * Активен ли Дистрибьютор (Деактирирован ли)
     */
    public function is_active()
    {
        return $this->is_active;
    }

    /*
     * Сделал ли он меньше 70 баллов
     * TRUE  - сделал 70 и более
     * FALSE - сделал < 70
     */
    public function is_compression()
    {
        return $this->compression;
    }

    /*
     * Сделал ли он вообще балы
     * TRUE  - хотя бы 1 и более
     * FALSE - не делал
     */
    public function is_level_compression()
    {
        return $this->level_compression;
    }

    /*
     * Возвращает ID родителя
     */
    public function get_parent_id()
    {
        return $this->parent_id;
    }

    /*
     * Меняем родителя у дистрибьютора
     */
    public function set_parent($parent_id)
    {
        $this->parent_id = $parent_id;
    }

    /*
     * Меня СО дистрибьютора
     */
    public function set_structure_points($point)
    {
        $this->structure_points = (double)$point;
    }

    /*
     * Меняем РО дистрибьютора
     */
    public function set_group_points($point)
    {
        $this->group_points = (double)$point;
    }


    /*
     * Есть ли дети
     */
    public function has_children()
    {
        return $this->has_children;
    }

    /*
     * Возвращает массив с детьми
     */
    public function children()
    {
        return $this->children;
    }

    /*
     * Меняет статус наличия детей
     * $status == true - есть дети и обратно
     */
    public function set_child_status($status)
    {
        $this->has_children = $status;
    }

    /*
     * Удаляем ребенка из массива $children по его ID (в md5)
     */
    public function remove_child($id)
    {
        unset($this->children[md5($id)]);
    }

    /*
     * Возвращаем ID дистрибьютора
     */
    public function id()
    {
        return $this->id;
    }

    /*
     * Вспомогателбная
     */
    public function director_range($number)
    {
        return ($number >= 10 && $number <= 13) ? true : false;
    }
}