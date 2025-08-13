<?php

namespace App\Http\Middleware;

use Closure;
use Auth;

class DealerPlus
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
            if(Auth::user()->roles_id == 5 || Auth::user()->roles_id == 1 || Auth::user()->roles_id == 4)
            {
                if(Auth::user()->roles_id == 3 || Auth::user()->roles_id == 5)
                {
                    if(Auth::user()->warehouses == null
                        || Auth::user()->warehouses->warehouse->is_active == false
                        || Auth::user()->is_active == false)
                    {
                        return redirect()->route('block_user');
                    }
                }
                return $next($request);
            }

        }
        return redirect()->route('login');
    }
}
