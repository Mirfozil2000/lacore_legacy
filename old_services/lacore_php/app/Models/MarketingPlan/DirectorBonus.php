<?php

namespace App\Models\MarketingPlan;

use Illuminate\Database\Eloquent\Model;

class DirectorBonus extends Model
{
    protected $table = "marketing_plan_director_bonus";
    protected $guarded = [];

    public function level_bonus()
    {
        return $this->hasMany('App\Models\MarketingPlan\DirectorLevelBonus', 'titles_id', 'id');
    }

}
