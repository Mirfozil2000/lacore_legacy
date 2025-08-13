<?php

namespace App\Models\Distributors;

use Illuminate\Database\Eloquent\Model;

class UserDistributor extends Model
{
    protected $table = "users_distributors";
    protected $guarded = [];

    public function warehouse()
    {
        return $this->hasOne('App\Models\Warehouses\Warehouse', 'id', 'warehouses_id');
    }
}
