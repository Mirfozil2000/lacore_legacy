<?php

namespace App\Models\MarketingPlan;

use Illuminate\Database\Eloquent\Model;

class DirectorLevelBonus extends Model
{
    protected $table = "marketing_plan_director_level_bonus";
    protected $guarded = [];

    public function director_bonus()
    {
        return $this->hasOne('App\Models\MarketingPlan\DirectorBonus', 'id', 'titles_id');
    }
}
