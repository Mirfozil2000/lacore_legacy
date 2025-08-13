<?php

namespace App\Models\Distributors;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class DistributorOrderItem extends Model
{
    use SoftDeletes;

    protected $table = 'distributors_orders_items';
    protected $guarded = [];

    public function item()
    {
        return $this->hasOne('App\Models\Base\Item', 'id', 'items_id');
    }
}
