<?php

namespace App\Exports\DataExport;

use App\Models\UserPoint;
use App\Models\UserStateHistories;
use App\User;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\FromArray;

class SalaryByWarehouseExport implements FromArray, WithHeadings, ShouldAutoSize
{
    static $warehousesId = null;
    static $year_month = 0;

    public function array() : array
    {
        $datas = [];
        if(static::$warehousesId == null)
            $datas = UserStateHistories::join('users',
                'users.id', '=', 'users_states_histories.users_id')
                ->where('users_states_histories.year_month', static::$year_month)
                ->where('users_states_histories.personal_bonus', '>', 0)
                ->orderBy('users.full_name')
                ->select(['users.full_name', 'users_states_histories.*'])->get();
        else
            $datas  = UserStateHistories::join('users',
                'users.id', '=', 'users_states_histories.users_id')
                ->join('users_distributors',
                    'users_distributors.users_id', '=', 'users_states_histories.users_id')
                ->where('users_distributors.warehouses_id', static::$warehousesId)
                ->where('users_states_histories.year_month', static::$year_month)
                ->where('users_states_histories.personal_bonus', '>', 0)
                ->orderBy('users.full_name')
                ->select(['users.full_name', 'users_states_histories.*'])->get();
        $result = [];
        $sum = 0;
        foreach ($datas as $data)
        {
            $point = UserPoint::where('users_id', $data->users_id)->where('year_month', static::$year_month)->first();
            $slice = [];
            $slice[0] = $data->users_id;
            $slice[1] = $data->full_name;

            $slice[2] = $point->personal_points;
            $slice[3] = $point->accumulative_personal_points;
            $slice[4] = $data->group_points;
            $slice[5] = $data->structure_points;

            $slice[6] = $data->personal_bonus;
            $slice[7] = $data->step_bonus;
            $slice[8] = $data->level_bonus;
            $slice[9] = $data->director_bonus;
            $slice[10] = (int)(($data->personal_bonus+$data->step_bonus+$data->level_bonus+$data->director_bonus)*4000);
            $result[] = $slice;
            $sum += ($data->personal_bonus+$data->step_bonus+$data->level_bonus+$data->director_bonus)*4000;
        }
        $result[] = [
            0 => '',
            1 => '',
            2 => '',
            3 => '',
            4 => '',
            5 => '',
            6 => 'Итого: '.number_format($sum, 0),
        ];
        return $result;
    }


    public function headings(): array
    {
        return [
            'ID Дистрибьютора',
            'Ф.И.О.',
            'ЛО(личный объем)',
            'НЛО',
            'РО(групповой объем)',
            'СО(структурный объем)',
            'Личный бонус',
            'Ступенчатый бонус',
            'Уровневый бонус',
            'Директорский бонус',
            'Зарплата'
        ];
    }
}
