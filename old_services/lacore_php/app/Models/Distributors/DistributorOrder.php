<?php

namespace App\Models\Distributors;

use App\Facades\YearMonth;
use App\Models\Salary\SalaryCalculate;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class DistributorOrder extends Model
{
    use SoftDeletes;

    protected $table = 'distributors_orders';
    protected $guarded = [];

    public function items()
    {
        return $this->hasMany('App\Models\Distributors\DistributorOrderItem', 'distributors_orders_id', 'id')->with('item');
    }

    public function quantity()
    {
        return DistributorOrderItem::where('distributors_orders_id', $this->id)->sum('quantity');
    }

    public function dealer()
    {
        return $this->hasOne('App\User', 'id', 'users_dealers_id');
    }

    public function distributor()
    {
        return $this->hasOne('App\User', 'id', 'users_distributors_id');
    }

    public function status()
    {
        return $this->hasOne('App\Models\Distributors\DistributorOrderStatus', 'id', 'distributors_orders_status_id');
    }

    public function warehouse()
    {
        return $this->hasOne('App\Models\Warehouses\Warehouse', 'id', 'warehouses_id');
    }

    public function is_deletable()
    {
        if(\Auth::user()->roles_id == 1)
            return true;

        $time_created = time() - (int)strtotime($this->created_at);
        $max_time = 24*60*60;

        if($time_created > $max_time || YearMonth::now() != $this->year_month)
            return false;
        return true;
    }

    public function is_movable()
    {
        if(YearMonth::now() == $this->year_month)
        {
            $salary_calculate = SalaryCalculate::where('year_month', YearMonth::previous())->first();
            if($salary_calculate == null || $salary_calculate->calculate == false)
                return true;
        }
        return false;
    }

    public function moved()
    {
        $yaer_month = ((int)date('Y', strtotime($this->created_at)))*100 + ((int)date('m', strtotime($this->created_at)));
        if($this->year_month != $yaer_month)
            return true;
        return false;
    }
}
