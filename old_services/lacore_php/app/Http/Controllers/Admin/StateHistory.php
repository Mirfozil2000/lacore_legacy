<?php

namespace App\Http\Controllers\Admin;

use App\Facades\YearMonth;
use App\Models\UserStateHistories;
use App\Models\UserTitle;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class StateHistory extends Controller
{
    public function show()
    {

        $state = UserStateHistories::orderBy('year_month')->first();
        $titles = UserTitle::orderBy('id')->get();

        $result = [];
        foreach ($titles as $title)
        {
            $data = [
                'title' => $title->name,
            ];
            $data['count'] = [];
            foreach (YearMonth::dates_range(9, 1, 1) as $year_month)
            {
                $count = UserStateHistories::where('year_month', $year_month)->where('users_titles_id', $title->id)->count();
                $data['count'][] = $count;
            }
            $result[] = $data;
        }


        return view('admin.states_histories', [
            'page_title' => 'Панель управления',
            'page_name' => 'Титулы системы',
            'titles' => $result,
            'break_date' => $state->year_month,
        ]);
    }
}
