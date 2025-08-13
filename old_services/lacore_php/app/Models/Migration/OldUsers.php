<?php

namespace App\Models\Migration;

use Illuminate\Database\Eloquent\Model;

class OldUsers extends Model
{
    protected $table = 'users_id';
    protected $guarded = [];
}
