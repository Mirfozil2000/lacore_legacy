<?php

namespace App\Http\Controllers\MainWarehouse;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class DealerController extends Controller
{
    public function show(Request $request)
    {
        $controller =  new \App\Http\Controllers\Admin\DealerController($request);
        return $controller->show();
    }
}
