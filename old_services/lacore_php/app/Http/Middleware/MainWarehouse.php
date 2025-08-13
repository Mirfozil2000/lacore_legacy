<?php

namespace App\Http\Middleware;

use Closure;
use Auth;

class MainWarehouse
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
    public function handle($request, Closure $next)
    {
        if(Auth::check())
        {
            if(Auth::user()->roles_id == 4 || Auth::user()->roles_id == 1)
                return $next($request);
        }
        return redirect()->route('main_page_for_all');
    }
}
