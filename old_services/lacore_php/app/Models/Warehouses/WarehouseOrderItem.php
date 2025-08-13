<?php

namespace App\Models\Warehouses;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class WarehouseOrderItem extends Model
{
    use SoftDeletes;

    protected $table = 'warehouses_orders_items';
    protected $guarded = [];

    public function items()
    {
        return $this->hasOne('App\Models\Base\Item', 'id', 'items_id');
    }
}
