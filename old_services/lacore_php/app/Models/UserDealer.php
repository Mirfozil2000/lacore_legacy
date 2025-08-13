<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class UserDealer extends Model
{
    use SoftDeletes;

    protected $table = "users_dealers";
    protected $guarded = [];

    public function warehouse()
    {
        return $this->hasOne('App\Models\Warehouses\Warehouse', 'id', 'warehouses_id');
    }

    public function user()
    {
        return $this->hasOne('App\User', 'id', 'users_id');
    }
}
