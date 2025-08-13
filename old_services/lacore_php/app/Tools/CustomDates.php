<?php
namespace App\Tools;

use App\Facades\YearMonth;
use App\Models\UserStateHistories;

class CustomDates
{
    public static function now()
    {
        return ((int)date('Y')*100) + (int)date('m');
    }

    public static function previous($range = 1)
    {
        if((int)date('m') != 1)
        {
            return CustomDates::now()-$range;
        }
        else
        {
            return ( (int)date('Y')-$range) * 100 + 12;
        }
    }

    public static function qa_end()
    {
        $now_month = (int)date('m', time()); $now_year = (int)date('Y', time());
        if($now_month == 12)
        {
            $now_month = 1; $now_year++;
        }
        else
            $now_month++;
        return $now_year*100 + $now_month;
    }

    public static function dates_range($range, $offset = 0, $reverse = 0, $break_date = 0)
    {
        $year_month_min = UserStateHistories::min('year_month');
        $now_month = (int)date('m', time()); $now_year = (int)date('Y', time());

        if($offset > 0)
        {
            //Если же пропускаем больше года
            if($offset > 12)
            {
                $cnt_years = (int) ($offset/12);
                $now_year -= $cnt_years; $new_offset = ($offset - $cnt_years*12);

                if($now_month <= $new_offset)
                {
                    $now_year--; $delta = $new_offset - $now_month;
                    $now_month = 12 - $delta;
                }
                else
                    $now_month -= $new_offset;
            }
            elseif($offset % 12 == 0)
            {
                $now_year -= (int) ($offset/12);
            }
            else
            {
                if($now_month <= $offset)
                {
                    $now_year--; $delta = $offset - $now_month;
                    $now_month = 12 - $delta;
                }
                else
                    $now_month -= $offset;

            }
        }

        $dates = [];
        for ($i = 0; $i < $range; $i++)
        {
            $dates[] = ($now_year*100) + $now_month;
            if($dates[$i] <= $year_month_min)
                break;

            if($now_month == 1)
            {
                $now_month = 12; $now_year--;
            }
            else
                $now_month--;
        }

        if($reverse == 0)
            return $dates;
        else
        {
            $result = [];
            for($i = count($dates)-1; $i >= 0; $i--)
                $result[] = $dates[$i];
            return $result;
        }
    }

    public static function getRealIpAddress()
    {
        $ip = '0.0.0.0';
        if (!empty($_SERVER['HTTP_CLIENT_IP']))   //check ip from share internet
        {
            $ip=$_SERVER['HTTP_CLIENT_IP'];
        }
        elseif (!empty($_SERVER['HTTP_X_FORWARDED_FOR']))   //to check ip is pass from proxy
        {
            $ip=$_SERVER['HTTP_X_FORWARDED_FOR'];
        }
        else
        {
            $ip=$_SERVER['REMOTE_ADDR'];
        }
        return $ip;
    }
}