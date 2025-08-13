<?php

namespace App\Http\Middleware;

use Closure;
use Auth;

class Distributor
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
            $user= Auth::user();
            if(Auth::user()->roles_id == 2 && ($user->passport_serial == null || mb_strlen($user->passport_serial) < 9 || $user->phone == null
            || mb_strlen($user->phone) < 9))
                return redirect()->route('distributors_setting_page');
            return $next($request);
        }
        return redirect()->route('login');
    }
}
