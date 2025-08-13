<?php
/**
 * Created by PhpStorm.
 * User: fello
 * Date: 17.04.2019
 * Time: 13:34
 */

namespace App\Tools;


use App\Facades\YearMonth;
use App\Models\UserStructure;
use App\User;

class UserMap
{
    private $distributors = [];
    private $children = [];
    public function __construct($year_month = null)
    {
        if($year_month == null || $year_month == YearMonth::now())
        {
            User::set_salary_year_month(YearMonth::now());
            $year_month = YearMonth::now();
        }
        elseif($year_month == YearMonth::now()-1)
        {
            $year_month = YearMonth::now()-1;
        }
        foreach (User::with('user_point')
            ->where('roles_id', 2)
            ->select([
                'users.id',
                'users.parent_id',
            ])
            ->get()->toArray() as $user)
        {
            $user['structure_points'] = 0;
            if($user['user_point'] == null)
                $user['user_point'] = 0;
            else
                $user['user_point'] = (float)$user['user_point']['personal_points'];
            #$user['structure_points'] += $user['user_point'];

            $this->distributors[$user['id']] = $user;
            $this->children[$user['id']] = [];
        }
        foreach ($this->distributors as $distributor)
        {
            $this->children[$distributor['parent_id']][] = $distributor;
        }

        $root = User::where('roles_id', 1)->select('id')->first();
        foreach ($this->children[$root->id] as $child)
            $this->deep_structure_points($child['id']);

        UserStructure::where('year_month', '<=', $year_month)->delete();
        foreach($this->distributors as $distributor)
            if($distributor['structure_points'] > 0)
            {
                UserStructure::create([
                    'users_id' => $distributor['id'],
                    'year_month' => $year_month,
                    'structure_points' => $distributor['structure_points']
                ]);
            }
    }

    public function deep_structure_points($id)
    {
        $point = $this->distributors[$id]['user_point'];
        foreach ($this->children[$id] as $child)
            $point += $this->deep_structure_points($child['id']);
        $this->distributors[$id]['structure_points'] = $point;
        return $point;
    }

}