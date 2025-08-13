<?php

namespace App\Http\Controllers\Admin;

use App\Exports\DataExport\ItemByWarehouseExport;
use App\Exports\DataExport\SalaryByWarehouseExport;
use App\Models\UserStateHistories;
use App\Models\Warehouses\Warehouse;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Maatwebsite\Excel\Facades\Excel;

class ReportItemController extends Controller
{
    public function show()
    {
        return view('admin.report_items', [
            'page_title' => 'Панель управления',
            'page_name' => 'Продажи товаров по ЯТТ',
        ]);
    }

    public function show_items_all()
    {
        return view('admin.report_items_all', [
            'page_title' => 'Панель управления',
            'page_name'  => 'Продажи товаров по всей системе',
        ]);
    }

    public function get_item_report(Request $request, $id = null, $year_month = null)
    {
        $warehouse = Warehouse::find($id);
        if($year_month == null || $warehouse == null)
            return redirect()->back();

        ItemByWarehouseExport::$year_month = $year_month;
        ItemByWarehouseExport::$warehousesId  = $warehouse->id;
        return Excel::download(new ItemByWarehouseExport, 'Отчет(ТОВАРЫ) '.$warehouse->name.'-'.mb_substr($year_month, 0, 4).'.'.mb_substr($year_month, 4).'.xlsx');
    }

    public function get_all_items_report(Request $request)
    {
        $year_month = $request->input('year_month');
        if($year_month == null)
            return redirect()->back();

        ItemByWarehouseExport::$year_month = $year_month;
        ItemByWarehouseExport::$warehousesId  = null;
        return Excel::download(new ItemByWarehouseExport, 'Отчет(ТОВАРЫ) всей системы'.mb_substr($year_month, 0, 4).'.'.mb_substr($year_month, 4).'.xlsx');

    }

}
