<?php

namespace App;

use App\Facades\YearMonth;
use App\Models\Distributors\UserDistributor;
use App\Models\UserDealer;
use App\Models\UserPoint;
use App\Models\UserStateHistories;
use App\Models\UserTitle;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Notifications\Notifiable;
use Illuminate\Foundation\Auth\User as Authenticatable;

class User extends Authenticatable
{
    use Notifiable;
    use SoftDeletes;

    protected $table = "users";
    protected $guarded = [];
    private static $year_month_salary = null;

    public function role()
    {
        return $this->hasOne('App\Models\Base\Role', 'id', 'roles_id');
    }

    public function region()
    {
        return $this->hasOne('App\Models\Base\Region', 'id', 'regions_id');
    }

    public function user_dealer()
    {
        return $this->hasOne('App\Models\UserDealer', 'users_id', 'id');
    }

    public function parent()
    {
        return User::find($this->parent_id);
    }

    public function get_children($count = 10)
    {
        return User::where('parent_id', $this->id)->limit($count)->get();
    }

    public function children()
    {
        return $this->hasMany('App\User', 'parent_id', 'id')->with('user_point');
    }

    public function wallet()
    {
        return $this->hasOne('App\Models\Wallet', 'users_id', 'id');
    }

    public function point_by_date($year_month, $between_date = null)
    {
        if($between_date == null)
            return UserPoint::where('users_id', $this->id)->where('year_month', $year_month)->first();
        return UserPoint::where('users_id', $this->id)->whereBetween('year_month', $year_month)->get();
    }

    public function point_by_count($count = 5)
    {
        return UserPoint::where('users_id', $this->id)->orderByDesc('year_month')->limit($count)->get();
    }

    public function point_by_date_number($year_month)
    {
        $result = UserPoint::where('users_id', $this->id)->where('year_month', $year_month)->first();
        if($result == null)
            return 0;
        return $result->personal_points;
    }

    /*
     * Для подсчета зарплаты пользователей
     * Возвращает количество ЛО предыдущего месяца
     * DEBUG 2019
     */
    public function user_point()
    {
        if(User::$year_month_salary == null)
            return $this->hasOne('App\Models\UserPoint', 'users_id', 'id')->where('year_month', YearMonth::previous());
        else
            return $this->hasOne('App\Models\UserPoint', 'users_id', 'id')->where('year_month', User::get_salary_year_month());
    }

    public function states_by_date($year_month, $between_date = null)
    {
        if($between_date == null)
        {
            $state = UserStateHistories::where('users_id', $this->id)->where('year_month', $year_month)->first();
            if($state != null)
                return $state;
            $state = UserStateHistories::where('users_id', $this->id)->orderByDesc('year_month')->first();
            return $state;
        }
        return UserStateHistories::where('users_id', $this->id)->whereBetween('year_month', $year_month)->get();
    }


    public function warehouses()
    {
        if($this->roles_id >= 3)
            return $this->hasOne('App\Models\UserDealer', 'users_id', 'id')->with('warehouse');
        return $this->hasOne('App\Models\Distributors\UserDistributor', 'users_id', 'id')->with('warehouse');
    }

    public function count_children()
    {
        return User::where('parent_id', $this->id)->count();
    }

    public function get_distributors($count = 5)
    {
        $warehouse_id = UserDealer::where('users_id', $this->id)->first();
        if($warehouse_id == null)
            return [];

        $distributors = UserDistributor::where('warehouses_id', $warehouse_id->warehouses_id)->limit($count)->get();
        $users = [];
        foreach ($distributors as $distributor)
            $users[] = User::find($distributor->users_id);
        return $users;
    }

    public function count_distributors()
    {
        $warehouse_id = UserDealer::where('users_id', $this->id)->first();
        if($warehouse_id == null)
            return 0;

        return UserDistributor::where('warehouses_id', $warehouse_id->warehouses_id)->count();
    }

    public function last_titles_model()
    {
        return $this->hasOne('App\Models\UserTitle', 'id', 'last_titles');
    }

    public function last_user_point()
    {
        return UserPoint::where('users_id', $this->id)->orderByDesc('year_month')->first();
    }

    /*
     * Переменная, значение которой является Годом-Месяцем для расчета зарплаты
     * Устанавливается при инициализации дерева, либо используется по-умолчанию за предыдущий месяц
     */
    public static function set_salary_year_month($year_month)
    {
        User::$year_month_salary = $year_month;
    }

    public static function get_salary_year_month()
    {
        return User::$year_month_salary == null ? YearMonth::previous() : User::$year_month_salary;
    }


}
