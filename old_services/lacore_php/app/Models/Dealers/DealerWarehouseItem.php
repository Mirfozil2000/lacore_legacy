<?php

namespace App\Models\Dealers;

use Illuminate\Database\Eloquent\Model;

class DealerWarehouseItem extends Model
{
    protected $table = 'dealers_warehouses_items';
    protected $guarded = [];

    public function item()
    {
        return $this->hasOne('App\Models\Base\Item', 'id', 'items_id');
    }
}
