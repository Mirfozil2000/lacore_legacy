<!DOCTYPE html>
<html>
    <head>
        <meta charset="utf-8" />
        <title>LaCore | Авторизация</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <meta content="LaCore CRM System" name="description" />
        <meta content="Coderthemes" name="author" />
        <meta http-equiv="X-UA-Compatible" content="IE=edge" />
        <link rel="shortcut icon" href="{{ asset("assets/images/favicon.ico") }}">
        <link href="{{ asset("assets/css/bootstrap.min.css") }}" rel="stylesheet" type="text/css" />
        <link href="{{ asset("assets/css/icons.css") }}" rel="stylesheet" type="text/css" />
        <link href="{{ asset("assets/css/style.css") }}" rel="stylesheet" type="text/css" />
        <script src="{{ asset("assets/js/modernizr.min.js") }}"></script>
        <style>
            ::placeholder {
                color: rgba(0,0,0,0.3);
                font-size: 0.90em;
            }

            input {
                color:black !important;
            }
        </style>
    </head>
    <body class="bg-accpunt-pages">
        <section>
            <div class="container">
                <div class="row">
                    <div class="col-sm-12">
                        <div class="wrapper-page">
                            <div class="account-pages">
                                <div class="account-box">
                                    <div class="account-logo-box">
                                        <h2 class="text-uppercase text-center" style="background: #2d3744">
                                            <a href="#" class="text-success">
                                                <span><img src="{{ asset("assets/images/logo32.png") }}" alt="" height="90"></span>
                                            </a>
                                        </h2>
                                        <h5 class="text-uppercase font-bold m-b-5 m-t-50">Войдите в свой аккаунт</h5>
                                    </div>
                                    <div class="account-content">
                                        <form class="form-horizontal" method="post" action="{{ route('login') }}">
                                            {{ csrf_field() }}
                                            <div class="form-group m-b-20 row">
                                                <div class="col-12">
                                                    <label for="emailaddress">Введите ваш логин</label>
                                                    <input class="form-control"  name="login" type="text" id="emailaddress" placeholder="Тут должен быть ваш логин">
                                                </div>
                                                @if ($errors->has('login'))
                                                <div class="col-lg-12">
                                                    <span style="color:red;">
                                                        {{ $errors->first('login') }}
                                                    </span>
                                                </div>
                                                @endif
                                            </div>

                                            <div class="form-group row m-b-20">
                                                <div class="col-12">
                                                    <label for="password">Введите ваш пароль</label>
                                                    <input class="form-control" type="password" name="password" required="" id="password" placeholder="Тут должен быть ваш пароль">
                                                </div>
                                                @if ($errors->has('password'))
                                                    <div class="col-lg-12">
                                                        <small>
                                                            {{ $errors->first('password') }}
                                                        </small>
                                                    </div>
                                                @endif
                                            </div>

                                            <div class="form-group row m-b-20">
                                                <div class="col-12">

                                                    <div class="checkbox checkbox-success">
                                                        <input id="remember" name="remember" type="checkbox" checked="">
                                                        <label for="remember">
                                                            Запомнить меня
                                                        </label>
                                                    </div>

                                                </div>
                                            </div>
                                            <div class="form-group row text-center m-t-10">
                                                <div class="col-12">
                                                    <button class="btn btn-md btn-block btn-primary waves-effect waves-light" type="submit">Войти</button>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </section>
    </body>
</html>
<script src="{{ asset("assets/js/jquery.min.js") }}"></script>
<script src="{{ asset("assets/js/tether.min.js") }}"></script>
<script src="{{ asset("assets/js/bootstrap.min.js") }}"></script>
<script src="{{ asset("assets/js/metisMenu.min.js") }}"></script>
<script src="{{ asset("assets/js/waves.js") }}"></script>
<script src="{{ asset("assets/js/jquery.slimscroll.js") }}"></script>
<script src="{{ asset("assets/js/jquery.core.js") }}"></script>
<script src="{{ asset("assets/js/jquery.app.js") }}"></script>