<?php

namespace App\Models\Warehouses;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class WarehouseOrder extends Model
{
    use SoftDeletes;

    protected $table = 'warehouses_orders';
    protected $guarded = [];

    public function items()
    {
        return $this->hasMany('App\Models\Warehouses\WarehouseOrderItem', 'warehouses_orders_id', 'id')->orderBy('created_at');
    }

    public function status()
    {
        return $this->hasOne('App\Models\Warehouses\WarehouseOrderStatus', 'id', 'warehouses_orders_status_id');
    }

    public function dealer()
    {
        return $this->hasOne('App\User', 'id', 'users_dealers_id');
    }

    public function warehouse()
    {
        return $this->hasOne('App\Models\Warehouses\Warehouse', 'id', 'warehouses_id');
    }
}
