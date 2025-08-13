<?php

namespace App\Http\Controllers\Admin;

use App\Exports\DataExport\ItemByWarehouseExport;
use App\Exports\DataExport\SalaryByWarehouseExport;
use App\Facades\YearMonth;
use App\Models\UserStateHistories;
use App\Models\Warehouses\Warehouse;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Maatwebsite\Excel\Facades\Excel;

class ReportWarehouseController extends Controller
{
    public function show()
    {
        return view('admin.report_warehouses', [
            'page_title' => 'Панель управления',
            'page_name' => 'Бонусы по ЯТТ',
        ]);
    }

    public function show_bonus_all()
    {
        return view('admin.report_bonus_all', [
            'page_title' => 'Панель управления',
            'page_name'  => 'Бонусы всех дистрибьюторов',
        ]);
    }

    public function get_salary_report(Request $request, $id = null, $year_month = null)
    {
        $warehouse = Warehouse::find($id);
        if($year_month == null || $warehouse == null)
            return redirect()->back();

        SalaryByWarehouseExport::$year_month = $year_month;
        SalaryByWarehouseExport::$warehousesId  = $warehouse->id;
        return Excel::download(new SalaryByWarehouseExport, 'Отчет(БОНУСЫ) '.$warehouse->name.'-'.mb_substr($year_month, 0, 4).'.'.mb_substr($year_month, 4).'.xlsx');
    }

    public function get_all_salary_report(Request $request)
    {
        $year_month = $request->input('year_month');
        if($year_month == null)
            return redirect()->back();

        SalaryByWarehouseExport::$year_month = $year_month;
        return Excel::download(new SalaryByWarehouseExport, 'Отчет(БОНУСЫ) по всем ЯТТ '.mb_substr($year_month, 0, 4).'.'.mb_substr($year_month, 4).'.xlsx');
    }


    public function get_warehouses_list(Request $request, $mode = null)
    {
        $year_month = $request->input('year_month');
        $result = new \stdClass(); $result->{'warehouses'} = [];

        $users_titles = UserStateHistories::with('user')->where('year_month', $year_month)->where("personal_points", '>=', 70)->get();

        if(count($users_titles) == 0)
        {
            $result->{'state'} = 'error';
            return json_encode($result);
        }

        foreach ($users_titles as $state)
        {
            if($state->personal_bonus < 1e-3)
                continue;
            $distributor_warehouse = $state->user->warehouses->warehouse;
            if($distributor_warehouse == null)
                continue;
            $warehouses_id = $distributor_warehouse->id;
            if(!isset($result->warehouses[$warehouses_id]))
            {
                if($mode == null)
                    $result->warehouses[$warehouses_id] = [
                        'name' =>$distributor_warehouse->name,
                        'url'  => route('admin_report_excel_warehouses', ['id' => $warehouses_id, 'year_month' => $year_month]),
                    ];
                else
                    $result->warehouses[$warehouses_id] = [
                        'name' =>$distributor_warehouse->name,
                        'url'  => route('admin_report_excel_items', ['id' => $warehouses_id, 'year_month' => $year_month]),
                    ];
            }

        }
        sort($result->warehouses);

        $result->{'state'} = 'success';
        return json_encode($result);
    }
}
