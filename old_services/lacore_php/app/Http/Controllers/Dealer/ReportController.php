<?php

namespace App\Http\Controllers\Dealer;

use App\Exports\DataExport\ItemByWarehouseExport;
use App\Exports\DataExport\SalaryByWarehouseExport;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Maatwebsite\Excel\Facades\Excel;

class ReportController extends Controller
{
    public function show()
    {
        return view('dealers.report', [
            'page_title' => 'Панель управления',
            'page_name' => 'Отчеты склада',
        ]);
    }

    public function get_salary_report(Request $request)
    {
        $year_month = $request->input('year_month');
        $warehouse = (Auth::user()->warehouses != null) ? Auth::user()->warehouses->warehouse : null;
        if($year_month == null || $warehouse == null)
            return redirect()->back();

        SalaryByWarehouseExport::$year_month = $year_month;
        SalaryByWarehouseExport::$warehousesId  = $warehouse->id;
        return Excel::download(new SalaryByWarehouseExport, 'Отчет(БОНУСЫ) '.$warehouse->name.'-'.mb_substr($year_month, 0, 4).'.'.mb_substr($year_month, 4).'.xlsx');
    }

    public function get_items_report(Request $request)
    {
        $year_month = $request->input('year_month');
        $warehouse = (Auth::user()->warehouses != null) ? Auth::user()->warehouses->warehouse : null;
        if($year_month == null || $warehouse == null)
            return redirect()->back();

        ItemByWarehouseExport::$year_month = $year_month;
        ItemByWarehouseExport::$warehousesId  = $warehouse->id;
        return Excel::download(new ItemByWarehouseExport, 'Отчет(ТОВАРЫ) '.$warehouse->name.'-'.mb_substr($year_month, 0, 4).'.'.mb_substr($year_month, 4).'.xlsx');
    }
}
