<?php

namespace App\Http\Controllers\Auth;

use App\User;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Foundation\Auth\RegistersUsers;

class RegisterController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | Register Controller
    |--------------------------------------------------------------------------
    |
    | This controller handles the registration of new users as well as their
    | validation and creation. By default this controller uses a trait to
    | provide this functionality without requiring any additional code.
    |
    */

    use RegistersUsers;

    /**
     * Where to redirect users after registration.
     *
     * @var string
     */
    protected $redirectTo = '/';

    public function showRegistrationForm()
    {
        return redirect()->route('login');
    }

    /**
     * Create a new controller instance.
     *
     * @return void
     */
    public function __construct()
    {
        $this->middleware('guest');
    }

    /**
     * Get a validator for an incoming registration request.
     *
     * @param  array  $data
     * @return \Illuminate\Contracts\Validation\Validator
     */
    protected function validator(array $data)
    {
        return Validator::make($data, [
            'full_name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'min:6', 'max:20'],
            'address' => ['required', 'string', 'min:6'],
            'passport_serial' => ['required', 'string', 'min:6', 'unique:users', 'max:15'],
            'password' => ['required', 'string', 'min:6', 'confirmed'],
            'login' => ['required', 'string', 'max:255', 'unique:users'],

            'regions_id' => ['required', 'integer'],
            'parent_id' => [ 'integer'],
            'roles_id' => ['required', 'integer'],

            'birth_date' => ['required', 'string'],
        ]);
    }

    /**
     * Create a new user instance after a valid registration.
     *
     * @param  array  $data
     * @return \App\User
     */
    protected function create(array $data)
    {
        $parent_id = $data['parent_id'];
        $parent = User::find($parent_id);

        if($parent != null)
        {
            $parent->has_children = true;
            $parent->save();
        }

        return User::create([
            'full_name' => $data['full_name'],
            'phone' => $data['phone'],
            'address' => $data['address'],
            'passport_serial' => $data['passport_serial'],
            'password' => Hash::make($data['password']),
            'login' => $data['login'],

            'regions_id' => $data['regions_id'],
            'parent_id' => (isset($data['parent_id']) && !empty($data['parent_id']) && is_numeric($data['parent_id']))
                            ? $data['parent_id'] : 0,
            'roles_id' => $data['roles_id'],

            'is_dealer' => ($data['roles_id'] >= 3 ) ? true : false,
            'has_children' => false,
            'is_active' => (isset($data['is_active']) && !empty($data['is_active'])) ? $data['is_active'] : true,
            'birth_date' => $data['birth_date'],
        ]);
    }
}
