<?php

namespace App\Models\Warehouses;

use App\Models\Dealers\DealerWarehouseItem;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Warehouse extends Model
{
    use SoftDeletes;

    protected $table = 'warehouses';
    protected $guarded = [];

    public function items()
    {
        return $this->hasOne('App\Models\Dealers\DealerWarehouseItem', 'warehouses_id', 'id');
    }

    public function region()
    {
        return $this->hasOne('App\Models\Base\Region', 'id', 'regions_id');
    }

    public function user_dealer()
    {
        return $this->hasMany('App\Models\UserDealer', 'warehouses_id', 'id')->with('user');
    }


    public function count_items()
    {
        return DealerWarehouseItem::where('warehouses_id', $this->id)->count();
    }
}
