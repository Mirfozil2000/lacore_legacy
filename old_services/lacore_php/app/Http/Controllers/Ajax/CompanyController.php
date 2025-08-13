<?php

namespace App\Http\Controllers\Ajax;

use App\Facades\YearMonth;
use App\Models\Base\Item;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\Distributors\DistributorOrderItem;

class CompanyController extends Controller
{
    public function difference_amount()
    {
        $now = DistributorOrderItem::join('distributors_orders',
            'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
            ->where('distributors_orders.year_month', YearMonth::now())
            ->groupBy('distributors_orders_items.items_id')->selectRaw('sum(distributors_orders_items.quantity) as sum, distributors_orders_items.items_id')
            ->pluck('sum','distributors_orders_items.items_id');

        $previous = DistributorOrderItem::join('distributors_orders',
            'distributors_orders.id', '=', 'distributors_orders_items.distributors_orders_id')
            ->where('distributors_orders.year_month', YearMonth::previous())
            ->groupBy('distributors_orders_items.items_id')->selectRaw('sum(distributors_orders_items.quantity) as sum, distributors_orders_items.items_id')
            ->pluck('sum','distributors_orders_items.items_id');



        $now_amount = 0; $previous_amount = 0;
        foreach ($now as $item_id=>$item_count)
        {
            $now_amount += Item::find($item_id)->price * $item_count;
        }

        foreach ($previous as $item_id=>$item_count)
        {
            $previous_amount += Item::find($item_id)->price * $item_count;
        }

        $result = new \stdClass();
        $result->{'now'} = $now_amount; $result->{'previous'} = $previous_amount;
        $result->{'difference'} = (int)(($now_amount / $previous_amount) * 100 - 100);

        echo json_encode($result);
        exit();
    }
}
