<?php

namespace App\Http\Controllers\Admin;

use App\Models\Base\Country;
use App\Models\Base\Item;
use App\Models\Distributors\DistributorOrderItem;
use App\Models\Warehouses\WarehouseOrderItem;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Yajra\DataTables\Facades\DataTables;
use App\Facades\YearMonth;

class ItemController extends Controller
{
    /*
     * Show all items in database
     */
    public function show()
    {
        $movements_items = [];
        if(Auth::user()->roles_id == 1 || Auth::user()->roles_id == 4)
        {
            foreach(YearMonth::dates_range(12, 0, 1) as $year_month)
            {
                $count_items_from_main_warehouse = WarehouseOrderItem::join('warehouses_orders',
                    'warehouses_orders.id', '=', 'warehouses_orders_items.warehouses_orders_id')
                    ->where('warehouses_orders.year_month', $year_month)
                    ->sum('warehouses_orders_items.quantity');
                $count_items_to_distributors = DistributorOrderItem::join('distributors_orders',
                    'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
                    ->where('distributors_orders.year_month', $year_month)
                    ->sum('distributors_orders_items.quantity');
                $movements_items[] = [
                    'year_month' => $year_month,
                    'from_main'  => $count_items_from_main_warehouse,
                    'to_distributors' => $count_items_to_distributors,
                ];
            }
        }

        $more_salable = [];
        foreach (YearMonth::dates_range(22, 0, 1) as $year_month)
        {
            $count_items_to_distributors = DistributorOrderItem::join('distributors_orders',
                'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
                ->where('distributors_orders.year_month', $year_month)
                ->groupBy('distributors_orders_items.items_id')->selectRaw('sum(distributors_orders_items.quantity) as sum, distributors_orders_items.items_id')
                ->pluck('sum','distributors_orders_items.items_id');

            if(count($count_items_to_distributors) == 0)
            {
                $more_salable[] = [
                    'count' => 0,
                    'year_month' => $year_month,
                    'items_name' => 'Нет данных',
                ];
                continue;
            }
            $count_items_to_distributors = $count_items_to_distributors->sort();
            $keys = $count_items_to_distributors->keys();

            $items_id = $keys->last();
            $count    = $count_items_to_distributors->last();
            $item_by_id = Item::find($items_id);
            if ($item_by_id == null) continue;
            $more_salable[] = [
                'count' => $count,
                'year_month' => $year_month,
                'items_name' => $item_by_id->name,
            ];
        }

        $deleted_items = Item::onlyTrashed()->count();
        return view('admin.items', [
            'page_title' => 'Панель управления',
            'page_name' => 'Все товары',
            'deleted_items' => $deleted_items,
            'movements_items' => $movements_items,
            'more_salable' => $more_salable,
        ]);
    }

    /*
     * Show form added items
     */
    public function add()
    {
        $country = Country::get();
        return view('admin.items_add', [
            'page_title' => 'Панель управления',
            'page_name' => 'Добавление товара',
            'countries' => $country,
        ]);
    }

    /*
     * Show form edited items
     */
    public function edit(Request $request, $id = null)
    {
        $item = Item::find($id);
        if($item == null)
            return redirect()->route('main_page_for_all');

        $country = Country::get();
        return view('admin.items_edit', [
            'page_title' => 'Панель управления',
            'page_name' => 'Редактирование товара',
            'countries' => $country,
            'item' => $item,
        ]);
    }

    /*
     * POST add item
     */
    public function put(Request $request)
    {
        $rules = [
            'name' => 'required|unique:items|max:300',
            'code' => 'required|unique:items',
            'price' => 'required|',
            'points' => 'required',
            'countries_id' => 'required|integer',
        ];

        $this->validate($request, $rules);
        $name = $request->input('name'); $code = $request->input('code');
        $price = $request->input('price'); $points = $request->input('points');
        $country_id = $request->input('countries_id');

        if(Country::find($country_id) == null)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Не указана страна');

            return redirect()->withInput()->back();
        }

        Item::create([
            'name' => $name,
            'code' => $code,
            'price' => $price,
            'points' => $points,
            'countries_id' => $country_id,
        ]);

        $request->session()->flash('status' , 'success');
        $request->session()->flash('message', 'Товар "'.$name.'" успешно добавлен в базу');
        return redirect()->back();
    }

    /*
     * POST update item
     */
    public function update(Request $request)
    {
        $rules = [
            'price' => 'required|',
            'points' => 'required',
            'countries_id' => 'required|integer',
        ];

        $this->validate($request, $rules);
        $name = $request->input('name'); $code = $request->input('code');
        $price = $request->input('price'); $points = $request->input('points');
        $country_id = $request->input('countries_id');
        $item_id = $request->input('item_id');

        if(Country::find($country_id) == null)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Не указана страна');

            return redirect()->withInput()->back();
        }

        $item = Item::find($item_id);
        if($item == null)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Редактируемого товара не существует');

            return redirect()->withInput()->back();
        }
        $unique_name = Item::where('name', $name)->where('id', '!=', $item->id)->count() == 0 ? true : false;
        $unique_code = Item::where('code', $code)->where('id', '!=', $item->id)->count() == 0 ? true : false;

        if(!$unique_code || !$unique_name)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Вы пытаетесь изменить код/название товара, но такой код/название уже существует');

            return redirect()->back();
        }

        $item->name = $name; $item->price = $price; $item->points = $points;
        $item->countries_id = $country_id; $item->code = $code;
        $item->save();

        $request->session()->flash('status' , 'success');
        $request->session()->flash('message', 'Товар успешно изменён');

        return redirect()->back();
    }

    /*
     * GET delete item
     */
    public function delete(Request $request, $id = null)
    {
        $item = Item::find($id);
        if($item == null)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Вы пытаетесь удалить несуществующий товар');

            return redirect()->back();
        }
        $name = $item->name; $item->delete();
        $request->session()->flash('status' , 'success');
        $request->session()->flash('message', 'Товар "'.$name.'" удален из базы данных');

        return redirect()->route('admin_items_page');
    }

    /*
     * GET delete item
     */
    public function restore(Request $request, $id = null)
    {
        $item = Item::onlyTrashed()->find($id);
        if($item == null)
        {
            $request->session()->flash('status' , 'error');
            $request->session()->flash('message', 'Вы пытаетесь восстановить несуществующий/активный товар');

            return redirect()->back();
        }
        $name = $item->name; $item->restore();
        $request->session()->flash('status' , 'success');
        $request->session()->flash('message', 'Товар "'.$name.'" успешно восстановлен');

        return redirect()->route('admin_items_page');
    }


    /*
     * API for show all items
     */
    public function items()
    {
        $items = Item::select();
        if(\Auth::user()->roles_id == 1)
            return Datatables::of($items)->addColumn('action', function ($item) {
                return '<a href="'.route('admin_items_edit_form_page', ['id' => $item->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-edit"></i> Изменить</a>';
            })->make(true);
        else
            return Datatables::of($items)
                ->make(true);
    }
    /*
     * API for show all deleted items
     */
    public function deleted_items()
    {
        $items = Item::onlyTrashed()->select();
        return Datatables::of($items)->addColumn('action', function ($item) {
            return '<a href="'.route('admin_items_restore_get_page', ['id' => $item->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-edit"></i> Восстановить</a>';
        })->make(true);
    }

}
