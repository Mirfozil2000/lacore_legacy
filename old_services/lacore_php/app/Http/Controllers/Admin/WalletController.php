<?php

namespace App\Http\Controllers\Admin;

use App\Models\Distributors\DistributorOrder;
use App\Models\Distributors\DistributorOrderItem;
use App\Models\Wallet;
use App\Models\WalletHistories;
use App\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Yajra\DataTables\Facades\DataTables;

class WalletController extends Controller
{
    public function show()
    {
        return view('admin.wallets', [
            'page_title' => 'Панель управления',
            'page_name' => 'Управление кошельками',
        ]);
    }

    /*
     * Get users info (by wallet)
     */
    public function user_data(Request $request)
    {
        $result = new \stdClass();
        $mode = $request->input('mode', null);
        $user_id = (int)$request->input('users_id', null);

        $user = User::find($user_id);
        if( $user == null )
        {
            $result->{'state'} = 'errors'; echo json_encode($result);
            exit();
        }
        $wallet = $user->wallet;
        if($wallet == null)
        {
            Wallet::create([
                'users_id' => $user->id,
                'money' => 0.,
            ]);
            $wallet = $user->wallet;
        }
        $result->{'state'} = 'success';
        $result->{'user_name'} = $user->full_name;
        $result->{'money'} = $wallet->money;
        $result->{'user_id'} = $user->id;

        echo json_encode($result); exit();
    }

    /*
     * Display wallet transactions
     */
    public function wallet_histories($users_id)
    {
        $wallet = Wallet::where('users_id', $users_id)->first();
        $query = WalletHistories::join('wallets_operations',
            'wallets_operations.id', '=', 'users_wallets_histories.operation_type')
            ->where('users_wallets_id', $wallet->id)->select(['users_wallets_histories.*', 'wallets_operations.name']);
        return Datatables::of($query)

            ->addColumn('money', function ($wallet)
            {
                return number_format($wallet->money, 0);
            })
            ->make(true);
    }

    /*
     * Added and remove money from wallet
     */
    public function operation(Request $request)
    {
        $result = new \stdClass();
        $mode = $request->input('mode', null); $user_id = (int)$request->input('user_id');
        $money = (double)$request->input('money');

        $user = User::find($user_id);
        if($user == null || $mode  == null || ($mode != 'remove' && $mode != 'add'))
        {
            $result->{'state'} = $mode; echo json_encode($result);
            exit();
        }

        if(\Auth::user()->roles_id == 4 && $user->roles_id == 2)
        {
            $result->{'state'} = $mode; echo json_encode($result);
            exit();
        }

        $wallet = $user->wallet;
        if($wallet == null)
        {
            $result->{'state'} = 'error-wallet'; echo json_encode($result);
            exit();
        }

        if($mode == 'remove' && $wallet->money < $money)
            $wallet->money -= $money;
        elseif($mode == 'remove')
            $wallet->money -= $money;
        elseif($mode == 'add')
            $wallet->money += $money;

        WalletHistories::create([
            'users_wallets_id' => $wallet->id,
            'money' => $money,
            'operation_type' => ($mode == 'add') ? 3 : 1,
        ]);
        $wallet->save();
        /*
         * LOGGING
         * ЛОГИРОВАНИЕ
         * LOG
         * ДОБАВИТЬ ЛОГИРОВАНИЕ
         * КТО СПИСАЛ КОГДА И С КАКОГО АЙПИ
         * ДОБАВИТЬ СПИСОК ОПЕРАЦИЙ
         * И ВЕСТИ ЛОГИРОВАНИЕ
         * НА КАЖДУЮ ИЗ НИХ
         */

        $result->{'state'} = 'success';
        $result->{'money'} = $wallet->money;
        if($mode == 'remove')
            $result->{'message'} = 'Сумма '.number_format($money, 0).' успешно списана с кошелька';
        else
            $result->{'message'} = 'Сумма '.number_format($money, 0).' успешно добавлена на кошелек';

        echo json_encode($result);
        exit();
    }
}
