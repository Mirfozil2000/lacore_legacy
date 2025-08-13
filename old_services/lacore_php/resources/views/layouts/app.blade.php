<!DOCTYPE html>
<html>
    <head>
        <meta charset="utf-8" />
        <title>LaCore | {{ $page_title }}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <meta content="A fully featured admin theme which can be used to build CRM, CMS, etc." name="description" />
        <meta content="Coderthemes" name="author" />
        <meta http-equiv="X-UA-Compatible" content="IE=edge" />

        @section("css_include")
        @show
    </head>
    <body>
        @section("modal_block")
        @show
        <!-- Begin page -->
        <div id="wrapper">
            <!-- Top Bar Start -->
            <div class="topbar">
                <!-- LOGO -->
                <div class="topbar-left">
                    <a href="{{ route('main_page_for_all') }}" class="logo">
                        <span><img src="{{ asset('assets/images/logo32.png') }}" alt="" height="60"></span>
                        <i><img src="{{ asset('assets/images/logo32.png') }}" alt="" height="20"></i>
                    </a>
                </div>
                <!-- Search and Account bar -->
                <nav class="navbar-custom">
                    <ul class="list-inline float-right mb-0">

                        @if(Auth::user()->roles_id == 3)
                        <li class="list-inline-item notification-list text-white mobile-hide" style="font-size:1.1em;">
                            На кошельке: <b>{{ number_format(Auth::user()->wallet->money, 0) }} сум</b>
                        </li>

                        <li class="list-inline-item notification-list text-white mobile-hide" style="font-size:1.1em; padding:0 10px;">
                           <b>|</b>
                        </li>
                        @endif
                        <li class="list-inline-item notification-list text-white mobile-hide">
                            @if(Auth::user()->roles_id == 3 || Auth::user()->roles_id == 5 || Auth::user()->roles_id == 2)
                                {{ Auth::user()->full_name }},
                            @endif
                            {{ Auth::user()->role->name }}

                        </li>
                        <li class="list-inline-item dropdown notification-list">
                            <a class="nav-link dropdown-toggle waves-effect waves-light nav-user" data-toggle="dropdown" href="#" role="button"
                               aria-haspopup="false" aria-expanded="false">
                                <img src="{{ asset('assets/images/users/avatar-1.jpg') }}" alt="user" class="rounded-circle">
                            </a>
                            <div class="dropdown-menu dropdown-menu-right profile-dropdown " aria-labelledby="Preview">
                                <a href="{{ route('main_page_for_all') }}" class="dropdown-item notify-item">
                                    <i class="zmdi zmdi-account-circle"></i> <span>Главная</span>
                                </a>
                                <form action="{{ route('logout') }}" method="post">
                                    {{ csrf_field() }}
                                    <button class="dropdown-item notify-item" style="cursor: pointer">
                                        <i class="zmdi zmdi-power"></i> <span>Выйти</span>
                                    </button>
                                </form>
                            </div>
                        </li>

                    </ul>
                    <ul class="list-inline menu-left mb-0">

                        <li class="float-left">
                            <button class="button-menu-mobile open-left waves-light waves-effect">
                                <i class="dripicons-menu"></i>
                            </button>
                        </li>
                        <li class="float-left " style="line-height: 65px;padding-left: 10px;">
                            <a href="{{ url()->previous() }}" class="text-white">
                                <i class="fa fa-backward m-r-5"></i>
                                Назад
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
            <!-- Top Bar End -->
            <!-- ========== Left Sidebar Start ========== -->
             @if(Auth::check())
                 @if(Auth::user()->roles_id == 1)
                     @include('menu.admin')
                 @elseif(Auth::user()->roles_id == 4)
                     @include('menu.main_dealer')
                 @elseif(Auth::user()->roles_id == 3)
                     @include('menu.dealer')
                 @elseif(Auth::user()->roles_id == 2)
                     @include('menu.distributors')
                 @endif
             @endif
            <!-- Left Sidebar End -->

            <!-- ============================================================== -->
            <!-- Start right Content here -->
            <!-- ============================================================== -->
            <div class="content-page">
                <!-- Start content -->
                <div class="content" @if(Route::currentRouteName() == 'dealer_orders_add_page') style="margin-top: 50px !important;" @endif>
                    <div class="container-fluid">

                        <div class="row">
                            <div class="col-12">
                                <div class="page-title-box">
                                    <h4 class="page-title float-left">{{ $page_title }}</h4>

                                    <ol class="breadcrumb float-right">
                                        <li class="breadcrumb-item">LaCore MLM</li>
                                        <li class="breadcrumb-item"><a href="{{ route('main_page_for_all') }}">Панель управления</a></li>
                                        <!-- Page Name -->
                                        <li class="breadcrumb-item active">{{ $page_name }}</li>
                                    </ol>

                                    <div class="clearfix"></div>
                                </div>
                            </div>
                        </div>
                        <!-- end row -->
                        @section('content_include')
                        @show
                    </div> <!-- container -->
                </div> <!-- content -->

                <footer class="footer text-right">
                    {{ date("Y") }} © LaCore - Панель Управления
                </footer>
            </div>
        </div>

    </body>
</html>
<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=UA-138562077-1"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());

    gtag('config', 'UA-138562077-1');
</script>

@section("javascript_include")
@show
