@extends('layouts.app')

@section('css_include')
    <link href="{{ asset('plugins/bootstrap-tagsinput/css/bootstrap-tagsinput.css') }}" rel="stylesheet" />
    <link href="{{ asset('plugins/bootstrap-select/css/bootstrap-select.min.css') }}" rel="stylesheet" />
    <link href="{{ asset('plugins/select2/css/select2.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/bootstrap-touchspin/css/jquery.bootstrap-touchspin.min.css') }}" rel="stylesheet" />
    <link rel="stylesheet" href="{{ asset('plugins/switchery/switchery.min.css') }}">
    <link rel="shortcut icon" href="{{ asset('assets/images/favicon.ico') }}">

    <link href="{{ asset('plugins/timepicker/bootstrap-timepicker.min.css') }}" rel="stylesheet">
    <link href="{{ asset('plugins/bootstrap-colorpicker/css/bootstrap-colorpicker.min.css') }}" rel="stylesheet">
    <link href="{{ asset('plugins/bootstrap-datepicker/css/bootstrap-datepicker.min.css') }}" rel="stylesheet">
    <link href="{{ asset('plugins/clockpicker/css/bootstrap-clockpicker.min.css') }}" rel="stylesheet">
    <link href="{{ asset('plugins/bootstrap-daterangepicker/daterangepicker.css') }}" rel="stylesheet">

    <link href="{{ asset('assets/css/bootstrap.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/icons.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/metismenu.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/style.css') }}" rel="stylesheet" type="text/css" />

    <style>
        .ajax_search_list
        {
            list-style: none;
            margin:0;
            padding: 0;
            background: #f1f1f1;
        }

        .ajax_search_list li
        {
            font-weight: bold;
            padding:5px 10px;
            cursor: pointer;
            transition: all 0.2s linear;
        }

        .ajax_search_list li:hover
        {
            background: white;
        }
    </style>
@endsection


@section('content_include')
    <div class="row">
        <div class="col-12">
            <div class="card-box">
                <h4 class="m-t-0 header-title"><b>Редактирование пользователя {{ $user->full_name }}. Измените только те поля, которые вам нужны, остальные можете не трогать(оставить пустыми)</b></h4>
                <p class="text-muted m-b-30 font-14">
                    Логин пользователя, серия паспорта и телефонный номер должны быть уникальными. Регистрировать два одинаковых номера или два одинаковых паспорта повторно запрещается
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
                        Пользователь не обновлен. Исправьте ошибки выше
                    </p>
                @endif
                <div class="row">
                    <div class="col-12">
                        <div >
                            <h5 style="color:green; padding-left:10px" class="mb-4 ">
                                <span>Идентификационный номер(ID): <b>{{ $user->id }}</b></span>
                                <br>
                                <span> Пользователь: {!!   ($user->is_active) ? '<b>Активен</b>' : '<b class="text-danger">Деактивирован</b>' !!}</span>
                            </h5>
                            <form class="form-horizontal" role="form" method="post" action="{{ route('admin_users_edit_post_page') }}">
                                <input type="hidden" name="users_id" value="{{ $user->id }}">
                                <div class="form-group row">
                                    <div class="col-lg-6">
                                        <label class="col-12 col-form-label">Редактирование Ф.И.О.</label>
                                        <div class="col-10">
                                            <input type="text" value="{{ $user->full_name }}" name="full_name"  class="form-control" placeholder="Введите фио пользователя">
                                        </div>
                                    </div>

                                    <div class="col-lg-6">
                                        <label class="col-12 col-form-label">Редактирование логина(для авторизации)</label>
                                        <div class="col-10">
                                            <input type="text" value="{{ $user->login }}" name="login" class="form-control" placeholder="username@lacore.uz">
                                        </div>
                                    </div>
                                </div>
                                <div class="form-group row">
                                    <div class="col-lg-6">
                                        <label class="col-12 col-form-label" for="example-email">Редактирование паспорта(уникальное поле)</label>
                                        <div class="col-10">
                                            <input type="text" value="{{ $user->passport_serial }}" id="example-email" name="passport_serial" class="form-control" placeholder="AA123456">
                                        </div>
                                    </div>
                                    <div class="col-lg-6">
                                        <label class="col-12 col-form-label" for="example-email">Редактирование телефона(уникальное поле)</label>
                                        <div class="col-10">
                                            <input type="text" placeholder="" name="phone" value="{{ $user->phone }}" data-mask="+999(99) 999-99-99" class="form-control">
                                        </div>
                                    </div>
                                </div>
                                <div class="form-group row">
                                    <div class="col-lg-6">
                                        <label class="col-12 col-form-label" for="example-email">Редактирование пароля(можно оставить пустым)</label>
                                        <div class="col-10">
                                            <input type="text"  id="example-email" name="password" class="form-control">
                                        </div>
                                    </div>
                                    <div class="col-lg-6">
                                        <label class="col-12 col-form-label">Редактирование региона</label>
                                        <div class="col-10">
                                            <select class="form-control" name="regions_id">
                                                @foreach($regions as $region)
                                                    <option @if($region->id == $user->regions_id) selected @endif value="{{ $region->id }}">{{ $region->name }}</option>
                                                @endforeach
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div class="form-group row">
                                    <div class="col-lg-6">
                                        <label class="col-12 col-form-label">Редактирование даты рождения</label>
                                        <div class="col-10">
                                            <div class="input-group">
                                                <input name="birth_date" value="{{ $user->birth_date }}" type="text" class="form-control" placeholder="mm-dd-yyyy" id="datepicker-autoclose">
                                                <span class="input-group-addon bg-custom b-0"><i class="mdi mdi-calendar text-white"></i></span>
                                            </div><!-- input-group -->
                                        </div>
                                    </div>

                                    <div class="col-lg-6">
                                        <label class="col-12 col-form-label" for="example-email">Редактирование адреса пользователя</label>
                                        <div class="col-10">
                                            <input type="text" placeholder="Введите ваш адрес" name="address" value="{{ $user->address }}" class="form-control">
                                        </div>
                                    </div>
                                </div>

                                <div class="form-group row">
                                    <div class="col-lg-6">
                                        <label class="col-12 col-form-label">Роль пользователя(изменить нельзя): <span style="color:red; font-weight: bold; font-size: 1.1em;">{{ $user->role->name }}</span></label>
                                    </div>
                                </div>

                                @if($user->roles_id == 2)
                                <section id="distributor">
                                    <div class="form-group row">
                                        <div class="col-lg-6">
                                            <label class="col-12 col-form-label">Кто пригласил(id)</label>
                                            <div class="col-10">
                                                <div class="input-group">
                                                    <input id="distributors_name" value="{{ $user->parent_id }}" autocomplete="off" type="text" class="form-control" name="parent_id" placeholder="Введите имя или ID пользователя">

                                                </div><!-- input-group -->
                                                <small>Пригласил(а): {{ \App\User::find($user->parent_id)->full_name }} ID: {{ $user->parent_id }}</small>
                                            </div>
                                            <div id="distributors_list">
                                            </div>
                                        </div>

                                        <div class="col-lg-6">
                                            <label class="col-12 col-form-label">Привязка к ЯТТ(складу)</label>
                                            <div class="col-10">
                                                <select name="distributors_warehouses_id" class="selectpicker" data-style="btn-bordered btn-success">
                                                    <option value="0">-- Выбрать --</option>
                                                    @if($user->warehouses != null)
                                                        @foreach($warehouses as $warehouse)
                                                            <option @if($user->warehouses->warehouses_id == $warehouse->id) selected @endif value="{{ $warehouse->id }}">{{ $warehouse->name }}</option>
                                                        @endforeach
                                                    @else
                                                        @foreach($warehouses as $warehouse)
                                                            <option value="{{ $warehouse->id }}">{{ $warehouse->name }}</option>
                                                        @endforeach
                                                    @endif
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                                @elseif($user->roles_id == 3 || $user->roles_id == 5)
                                <!-- Dealer Zone -->
                                <section id="dealer">
                                    <div class="form-group row">
                                        <div class="col-lg-6">
                                            <label class="col-12 col-form-label">Привязка к ЯТТ(складу)</label>
                                            <div class="col-10">
                                                <select name="dealer_warehouses_id" class="selectpicker" data-style="btn-bordered btn-success">
                                                    <option value="0">-- Выбрать --</option>
                                                    @if($user->warehouses != null)
                                                        @foreach($warehouses as $warehouse)
                                                            <option @if($user->warehouses->warehouses_id == $warehouse->id) selected @endif value="{{ $warehouse->id }}">{{ $warehouse->name }}</option>
                                                        @endforeach
                                                    @else
                                                        @foreach($warehouses as $warehouse)
                                                            <option value="{{ $warehouse->id }}">{{ $warehouse->name }}</option>
                                                        @endforeach
                                                    @endif
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                                @endif


                                {{ csrf_field() }}
                                <div class="form-group row mt-5 justify-content-between">
                                    <div class="d-flex">
                                        <span class="input-group-btn" style="padding: 0 20px;">
                                            <button class="btn waves-effect waves-light btn-primary">Сохранить изменения</button>
                                        </span>

                                        <span class="input-group-btn">
                                            <div id="deactivate" class="btn waves-effect waves-light btn-danger" style="line-height: 23px;">{{ $user->is_active ? 'Деактивировать' : 'Активировать' }}</div>
                                        </span>
                                    </div>

                                    <p style="color:#673ab7;">Проверьте, правильно ли вы указали все данные</p>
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
    <script type="text/javascript" src="{{ asset('assets/pages/jquery.form-advanced.init.js') }}"></script>


    <script src="{{ asset('plugins/moment/moment.js') }}"></script>
    <script src="{{ asset('plugins/timepicker/bootstrap-timepicker.js') }}"></script>
    <script src="{{ asset('plugins/bootstrap-colorpicker/js/bootstrap-colorpicker.min.js') }}"></script>
    <script src="{{ asset('plugins/bootstrap-datepicker/js/bootstrap-datepicker.min.js') }}"></script>
    <script src="{{ asset('plugins/clockpicker/js/bootstrap-clockpicker.min.js') }}"></script>
    <script src="{{ asset('plugins/bootstrap-daterangepicker/daterangepicker.js') }}"></script>

    <script src="{{ asset('plugins/bootstrap-inputmask/bootstrap-inputmask.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/autoNumeric/autoNumeric.js') }}" type="text/javascript"></script>

    <script>
        jQuery(document).ready(function () {
            jQuery('#datepicker-autoclose').datepicker({
                autoclose: true,
                todayHighlight: true,
                regional: 'ru-RU',
            });

            $('#deactivate').click(function () {

                $.ajax({
                    url: "{{ route('admin_users_deactivate', ['id' => $user->id]) }}",
                    method: "GET",
                    data: {

                    },
                    success: function (data) {
                        if(data === 'success')
                            window.location = ''
                    }
                })
            });

            $('#distributors_name').keyup(function(){
                let query = $(this).val();
                if(query !== '')
                {
                    $.ajax({
                        url: "{{ route('admin_api_search_distributors') }}",
                        method: "POST",
                        data: {
                            name:query,
                            _token: '{{ csrf_token() }}'
                        },
                        success:function(data){
                            $('#distributors_list').fadeIn();
                            $('#distributors_list').html(data);

                            $('.distributors_name_li').click( function(){
                                $('#distributors_name').val($(this).attr('data-id'));
                                $('#distributors_list').fadeOut();
                            });
                        }
                    });
                }
                else
                {
                    $('#distributors_list').fadeOut();
                }
            });
        });

    </script>

    <script src="{{ asset('assets/js/jquery.core.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.app.js') }}"></script>
@endsection