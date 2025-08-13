<?php

namespace App\Http\Controllers\MainWarehouse;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class ManagementItemsController extends Controller
{
    public function show_added_items()
    {
        return view('main_dealer.added_items', [
            'page_title' => 'Панель управления',
            'page_name' => 'Добавление товара на основной склад',
        ]);
    }
}
