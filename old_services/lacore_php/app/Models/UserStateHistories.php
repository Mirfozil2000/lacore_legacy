<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserStateHistories extends Model
{
    protected $table = 'users_states_histories';
    protected $guarded = [];

    public function title()
    {
        return $this->hasOne('App\Models\UserTitle', 'id', 'users_titles_id');
    }

    public function user()
    {
        return $this->hasOne('App\User', 'id', 'users_id');
    }

    public function salary()
    {
        return ($this->personal_bonus + $this->level_bonus + $this->step_bonus + $this->director_bonus)*4000;
    }
}
