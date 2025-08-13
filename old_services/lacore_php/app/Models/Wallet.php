<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Wallet extends Model
{
    protected $table = 'users_wallets';
    protected $guarded = [];

    public function histories()
    {
        return $this->hasMany('App\Models\WalletHistories', 'users_wallets_id', 'id');
    }
}
