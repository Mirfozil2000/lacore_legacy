<?php

namespace App\Http\Controllers\Development;


use App\Facades\YearMonth;
use App\Models\Base\Item;
use App\Models\Distributors\DistributorOrder;
use App\Models\Distributors\DistributorOrderItem;
use App\Http\Controllers\Controller;
use App\Models\MarketingPlan\Qualification;
use App\Models\Salary\SalaryCalculate;
use App\Models\UserPoint;
use App\Models\UserStateHistories;
use App\Models\UserStructure;
use App\Models\Warehouses\Warehouse;
use App\User;


class TestingQualificationController extends Controller
{
    public function show()
    {
        UserStateHistories::where('year_month', 202108)->delete();
        SalaryCalculate::where('year_month', 202108)->delete(); 
    }
}
