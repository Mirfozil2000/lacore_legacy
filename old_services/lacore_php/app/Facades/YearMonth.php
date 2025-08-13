<?php
/**
 * Created by PhpStorm.
 * User: fello
 * Date: 08.12.2018
 * Time: 17:20
 */

namespace App\Facades;
use Illuminate\Support\Facades\Facade;


class YearMonth extends Facade
{
    protected static function getFacadeAccessor()
    {
        return 'year_month';
    }
}