<?php

namespace App\Http\Controllers\Development;

use App\Models\Distributors\UserDistributor;
use App\Models\UserPoint;
use App\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class UserGenerator extends Controller
{
    public function generate()
    {
        /*
        $admin_id = 45171;

        foreach (User::where('parent_id', $admin_id)->get() as $user)
            $user->delete();

        foreach (User::where('login', 'LIKE', 'test_users_%')->get() as $user)
            $user->delete();


        $users = [];
        for($i = 0; $i <= 15; $i++)
        {
            $users[$i] = User::create([
                'full_name' => 'test_user_'.$i,
                'login' => 'test_user_22_'.$i."@lacore.uz",
                'password' => \Hash::make(123456),
                'phone' => '+9312293141'.$i,
                'address' => 'S2treet '.$i,
                'passport_serial' => '11TEST'.$i,
                'is_dealer' => false,
                'has_children' => false,
                'is_active' => true,
                'regions_id' => 5,
                'parent_id' => 45171,
                'roles_id' => 2,
                'max_level' => 1,
                'max_titles' => 1,
                'qualification' => false,
                'birth_date' => '1985-02-12',
            ]);
            $users[$i] = $users[$i]->fresh();
        }

        foreach ($users as $user)
        {
            UserDistributor::create([
                'users_id' => $user->id,
                'warehouses_id' => 5,
            ]);
        }

        for($i = 1; $i <= 5; $i++)
        {
            $users[$i]->parent_id = $users[0]->id;
            $users[$i]->save();
        }

        $users[6]->parent_id = $users[1]->id;
        $users[7]->parent_id = $users[1]->id;
        $users[8]->parent_id = $users[6]->id;
        $users[9]->parent_id = $users[7]->id;
        $users[10]->parent_id = $users[8]->id;
        $users[11]->parent_id = $users[9]->id;
        $users[12]->parent_id = $users[2]->id;
        $users[13]->parent_id = $users[12]->id;
        $users[14]->parent_id = $users[4]->id;
        $users[15]->parent_id = $users[5]->id;

        for($i = 6; $i <= 15; $i++)
            $users[$i]->save();


        $points = [];
        for($i = 0; $i <= 15; $i++)
        {
            $points[$i] = UserPoint::create([
                'users_id' => $users[$i]->id,
                'personal_points' => ($i == 0) ? 1000 : 100,
                'accumulative_personal_points' => 0,
                'year_month' => 201902
            ]);
            $points[$i] = $points[$i]->fresh();
        }*/
    }
}
