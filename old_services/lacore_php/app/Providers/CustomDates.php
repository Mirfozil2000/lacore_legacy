<?php
/**
 * Created by PhpStorm.
 * User: fello
 * Date: 08.12.2018
 * Time: 17:23
 */

namespace App\Providers;
use Illuminate\Support\ServiceProvider;
use App\Tools\CustomDates as YearMonth;


class CustomDates extends ServiceProvider
{
    public function register()
    {
        $this->app->bind('year_month', function () {
            return new YearMonth;
        });
    }
}