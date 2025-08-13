<?php

namespace App\Http\Controllers\Ajax;

use App\Facades\YearMonth;
use App\Models\UserPoint;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class DistributorController extends Controller
{
    public function difference_personal_points()
    {
        $points = UserPoint::where('year_month', YearMonth::now())->sum('personal_points');
        $previous_points = UserPoint::where('year_month', YearMonth::previous())->sum('personal_points');

        $result = new \stdClass();
        $result->{'personal_points'} = $points;
        $result->{'previous'} = $previous_points;
        $result->{'difference'} = mb_substr( (($points/$previous_points * 100) - 100), 0, 6);
        $result->{'count'} = $points-$previous_points;



        echo json_encode($result);
        exit();
    }
}
