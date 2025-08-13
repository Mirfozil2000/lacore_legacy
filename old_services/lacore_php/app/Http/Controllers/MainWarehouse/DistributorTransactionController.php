<?php

namespace App\Http\Controllers\MainWarehouse;

use App\Facades\YearMonth;
use App\Models\Distributors\DistributorOrder;
use App\Models\Distributors\DistributorOrderItem;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Yajra\DataTables\Facades\DataTables;

class DistributorTransactionController extends Controller
{
    public function show_all()
    {
        $orders_now = DistributorOrder::where('year_month', YearMonth::now())
            ->count();
        $orders_previous = DistributorOrder::where('year_month', YearMonth::previous())
            ->count();

        $orders = [];
        $orders_items = [];
        foreach (YearMonth::dates_range(8, 0, 1) as $year_month)
        {
            $orders[] = [
                'count' => DistributorOrder::where('year_month', $year_month)
                    ->count(),
                'year_month' => $year_month,
            ];

            $orders_items[] = [
                'count' => DistributorOrder::join('distributors_orders_items',
                    'distributors_orders_items.distributors_orders_id', 'distributors_orders.id')
                    ->where('distributors_orders.year_month', $year_month)
                    ->sum('distributors_orders_items.quantity'),
                'year_month' => $year_month,
            ];
        }

        return view('main_dealer.orders', [
            'page_title' => 'Панель управления',
            'page_name' => 'Все заказы дилеров системы LaCore',
            'orders_now' => $orders_now,
            'orders_previous' => $orders_previous,
            'orders' => $orders,
            'orders_items' => $orders_items,
        ]);
    }

    public function orders_all()
    {
        $transactions = DistributorOrder::join('warehouses',
            'distributors_orders.warehouses_id', '=', 'warehouses.id')
            ->join('users', 'users.id', '=', 'distributors_orders.users_distributors_id')
            ->select(['warehouses.name', 'distributors_orders.*', 'users.full_name']);

        return Datatables::of($transactions)
            ->addColumn('action', function ($transaction)
            {
                return '<a href="'.route('dealer_orders_show_detail_page', ['id' => $transaction->id]).'" class="btn btn-sm btn-primary"><i class="fa fa-eye"></i> Подробнее</a>';
            })
            ->addColumn('details_url', function($transaction) {
                return route('dealer_api_orders_detail', $transaction->id);
            })
            ->addColumn('sum', function ($transaction)
            {
                if(!$transaction->custom_moved)
                    return number_format(DistributorOrderItem::where('distributors_orders_id', $transaction->id)
                        ->sum(\DB::raw('price * quantity')), 0).' сум';
                else
                    return '*'.number_format(DistributorOrderItem::where('distributors_orders_id', $transaction->id)
                            ->sum(\DB::raw('price * quantity')), 0).' сум';
            })
            ->addColumn('points', function ($transaction)
            {
                return DistributorOrderItem::where('distributors_orders_id', $transaction->id)
                    ->sum(DB::raw('quantity*points'));
            })
            ->addColumn('quantity', function ($transaction)
            {
                return number_format(DistributorOrderItem::where('distributors_orders_id', $transaction->id)
                        ->sum('quantity'), 0);
            })
            ->addColumn('distributors_orders_status_id', function ($transaction)
            {
                return $transaction->status->name;
            })
            ->addColumn('created_at', function ($transaction)
            {
                return mb_substr($transaction->created_at, 0, 10);
            })
            ->make(true);
    }

    public function order_detail($id)
    {
        $transaction = DistributorOrderItem::join('items',
            'items.id', '=', 'distributors_orders_items.items_id')
            ->where('distributors_orders_items.distributors_orders_id', $id)
            ->select(['items.name', 'items.code', 'distributors_orders_items.*']);
        return Datatables::of($transaction)
            ->addColumn('promotion', function ($transaction)
            {
                if($transaction->promotion)
                    return 'Да';
                return 'Нет';
            })
            ->make(true);
    }
}
