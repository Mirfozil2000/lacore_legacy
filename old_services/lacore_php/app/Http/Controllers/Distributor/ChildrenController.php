<?php

namespace App\Http\Controllers\Distributor;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class ChildrenController extends Controller
{
    public function show_children()
    {
        $user = \Auth::user();
        if($user == null)
            return abort(404);

        return view('admin.distributors_children', [
            'page_title' => 'Панель управления',
            'page_name' => 'Первая линия '.$user->full_name,
            'parent' => $user,
        ]);
    }

}
