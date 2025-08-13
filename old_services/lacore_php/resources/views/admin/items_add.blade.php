@extends('layouts.app')

@section('css_include')
    <link href="{{ asset('plugins/bootstrap-tagsinput/css/bootstrap-tagsinput.css') }}" rel="stylesheet" />
    <link href="{{ asset('plugins/bootstrap-select/css/bootstrap-select.min.css') }}" rel="stylesheet" />
    <link href="{{ asset('plugins/select2/css/select2.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/bootstrap-touchspin/css/jquery.bootstrap-touchspin.min.css') }}" rel="stylesheet" />
    <link rel="stylesheet" href="{{ asset('plugins/switchery/switchery.min.css') }}">
    <link rel="shortcut icon" href="{{ asset('assets/images/favicon.ico') }}">
    <link href="{{ asset('assets/css/bootstrap.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/icons.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/metismenu.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/style.css') }}" rel="stylesheet" type="text/css" />
@endsection


@section('content_include')
    <div class="row">
        <div class="col-12">
            <div class="card-box">
                <h4 class="m-t-0 header-title card-box-title mb-3">Добавление нового товара в базу LaCore</h4>
                <p class="text-muted m-b-30 font-14">
                    Код товара и его название должены быть уникальные!
                </p>
                @if(Session::has('status'))
                <h5 class="mt-4" style="color: @if(Session::get('status') == 'success') green @else red @endif">
                    {{ Session::get('message') }}
                </h5>
                @endif

                @if($errors->any())
                    @foreach ($errors->all() as $error)
                        <h5 class="mt-2" style="color: @if(Session::get('status') == 'success') green @else red @endif">
                            - {{ $error }}
                        </h5>
                    @endforeach
                    <p class="mt-1">
                        Товар не добавлен в базу данных, исправьте ошибки выше
                    </p>
                @endif
                <div class="row">
                    <div class="col-12">
                        <div class="p-20">
                            <form class="form-horizontal" role="form" method="post" action="{{ route('admin_items_add_post_page') }}">
                                <div class="form-group row">
                                    <label class="col-2 col-form-label">Название товара</label>
                                    <div class="col-10">
                                        <input type="text" value="{{ old('name') }}" name="name" required class="form-control" placeholder="Введите название товара">
                                    </div>
                                </div>
                                <div class="form-group row">
                                    <label class="col-2 col-form-label" for="example-email">Код товара</label>
                                    <div class="col-10">
                                        <input type="text" value="{{ old('code') }}" id="example-email" name="code" required class="form-control" placeholder="Введите код товара">
                                    </div>
                                </div>
                                <div class="form-group row">
                                    <label class="col-2 col-form-label">Баллы за товар</label>
                                    <div class="col-10">
                                        <input type="text" value="{{ old('points') }}" class="form-control" name="points" placeholder="Введите баллы, которые дистрибьютор получит за товар">
                                    </div>
                                </div>

                                <div class="form-group row">
                                    <label class="col-2 col-form-label">Цена товара (дилерская)</label>
                                    <div class="col-10">
                                        <input type="text" value="{{ old('price') }}" class="form-control" name="price" placeholder="Введите цену товара, без пробелов и без слова сум">
                                    </div>
                                </div>
                                <div class="form-group row">
                                    <label class="col-2 col-form-label">Выберите страну</label>
                                    <div class="col-10">
                                        <select class="form-control" name="countries_id">
                                            @foreach($countries as $country)
                                                <option @if($country->id == 1) selected @endif value="{{ $country->id }}">{{ $country->name }}</option>
                                            @endforeach
                                        </select>
                                    </div>
                                </div>
                                {{ csrf_field() }}
                                <div class="form-group row mt-5">
                                    <span class="input-group-btn">
                                        <button class="btn waves-effect waves-light btn-primary">Добавить товар в базу</button>
                                    </span>


                                </div>
                            </form>
                        </div>
                    </div>

                </div>
                <!-- end row -->

            </div> <!-- end card-box -->
        </div><!-- end col -->
    </div>
@endsection

@section('javascript_include')
    <script src="{{ asset('assets/js/modernizr.min.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.min.js') }}"></script>
    <script src="{{ asset('assets/js/tether.min.js') }}"></script><!-- Tether for Bootstrap -->
    <script src="{{ asset('assets/js/bootstrap.min.js') }}"></script>
    <script src="{{ asset('assets/js/metisMenu.min.js') }}"></script>
    <script src="{{ asset('assets/js/waves.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.slimscroll.js') }}"></script>


    <script src="{{ asset('plugins/switchery/switchery.min.js') }}"></script>
    <script src="{{ asset('plugins/bootstrap-tagsinput/js/bootstrap-tagsinput.min.js') }}"></script>
    <script src="{{ asset('plugins/select2/js/select2.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-select/js/bootstrap-select.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-filestyle/js/bootstrap-filestyle.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-touchspin/js/jquery.bootstrap-touchspin.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-maxlength/bootstrap-maxlength.min.js') }}" type="text/javascript"></script>
    <script type="text/javascript" src="{{ asset('plugins/autocomplete/jquery.mockjax.js') }}"></script>
    <script type="text/javascript" src="{{ asset('plugins/autocomplete/jquery.autocomplete.min.js') }}"></script>
    <script type="text/javascript" src="{{ asset('plugins/autocomplete/countries.js') }}"></script>
    <script type="text/javascript" src="{{ asset('assets/pages/jquery.autocomplete.init.js') }}"></script>
    <script type="text/javascript" src="{{ asset('assets/pages/jquery.form-advanced.init.js') }}"></script>


    <script src="{{ asset('assets/js/jquery.core.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.app.js') }}"></script>
@endsection