@extends('layouts.app')

@section('css_include')
    <link href="{{ asset('plugins/datatables/dataTables.bootstrap4.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/datatables/buttons.bootstrap4.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/datatables/responsive.bootstrap4.min.css') }}" rel="stylesheet" type="text/css" />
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

    <link rel="shortcut icon" href="{{ asset('assets/images/favicon.ico') }}">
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
        @if(Auth::user()->roles_id == 1)
        <div class="col-6">
            <div class="card-box">
                <h4 class="m-t-0 header-title"><b>Поиск по дистрибьюторам</b></h4>
                <p class="text-muted font-13 m-b-30">
                    Введите имя/ID дистрибьютора в поле ввода ниже
                </p>
                <div class="panel-body d-flex">
                    <div class="form-group row w-100">
                        <div class="col-12">
                            <div class="input-group">
                                <input id="distributors_name" autocomplete="off" type="text" class="form-control" name="parent_id" placeholder="Введите имя или ID пользователя">
                                <button data-distributor-id="" id="distributors_wallet_search" class="btn btn-primary" style="cursor: pointer">Найти</button>
                            </div><!-- input-group -->
                            <div class="input-group">

                            </div>
                        </div>
                        <div id="distributors_list" style="padding: 0 10px;width: 100%;">
                        </div>
                    </div>
                </div>
            </div>
        </div>
        @endif

        <div class="@if(Auth::user()->roles_id == 1) col-6 @else col-12 @endif">
            <div class="card-box">
                <h4 class="m-t-0 header-title"><b>Поиск по дилерам</b></h4>
                <p class="text-muted font-13 m-b-30">
                    Введите имя/ID дилера в поле ввода ниже
                </p>
                <div class="panel-body d-flex">
                    <div class="form-group row w-100">
                        <div class="col-12">
                            <div class="input-group">
                                <input id="dealers_name" autocomplete="off" type="text" class="form-control" name="parent_id" placeholder="Введите имя или ID пользователя">
                                <button data-dealer-id="" id="dealers_wallet_search" class="btn btn-primary" style="cursor: pointer">Найти</button>
                            </div><!-- input-group -->
                        </div>
                        <div id="dealers_list" style="padding: 0 10px;width: 100%;">
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div> <!-- end row -->


    <div class="row" id="distributors-by-titles" style="display: none">
        <div class="col-12">
            <div class="card-box table-responsive">
                <h4 class="m-t-0 header-title" id="wallet-users-name">Кошелек пользователя</h4>
                <p class="text-muted font-13 m-b-30">
                    Кошелек пользователя системы LaCore. Ниже вы можете добавить деньги на счет пользователя или списать их. Таблица ниже показывает историю транзакций пользователя
                </p>
                <div class="panel-body mb-4 d-flex flex-column">
                    <div class="d-flex justify-content-between">
                        <div id="wallet-users-money" style="font-size:1.3em; color:black;"></div>
                    </div>

                    <div class="form-group row w-100 mt-4">
                        <div class="col-5">
                            <div class="input-group">
                                <input id="input-money-add"  autocomplete="off" type="text" class="form-control" placeholder="Зачисление денег на кошелек">
                                <button data-user-id="" id="wallet-add-money"  class="btn btn-success" style="cursor: pointer">Добавить</button>
                            </div><!-- input-group -->
                        </div>
                        <div class="col-2"></div>
                        <div class="col-5 justify-content-end">
                            <div class="input-group">
                                <input autocomplete="off" id="input-money-remove" type="text" class="form-control"  placeholder="Списание денег с кошелька">
                                <button data-user-id=""  id="wallet-remove-money" class="btn btn-danger" style="cursor: pointer">Списать</button>
                            </div><!-- input-group -->
                        </div>
                    </div>
                </div>
                <div class="panel-body" id="insert_place">

                </div>
            </div>
        </div>
    </div> <!-- end row -->
@endsection

@section('javascript_include')
    <script src="{{ asset('assets/js/modernizr.min.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.min.js') }}"></script>
    <script src="{{ asset('assets/js/tether.min.js') }}"></script><!-- Tether for Bootstrap -->
    <script src="{{ asset('assets/js/bootstrap.min.js') }}"></script>
    <script src="{{ asset('assets/js/metisMenu.min.js') }}"></script>
    <script src="{{ asset('assets/js/waves.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.slimscroll.js') }}"></script>
    <script src="{{ asset('plugins/datatables/jquery.dataTables.min.js') }}"></script>
    <script src="{{ asset('plugins/datatables/dataTables.bootstrap4.min.js') }}"></script>
    <script src="{{ asset('plugins/datatables/dataTables.buttons.min.js') }}"></script>
    <script src="{{ asset('plugins/datatables/buttons.bootstrap4.min.js') }}"></script>
    <script src="{{ asset('plugins/datatables/jszip.min.js') }}"></script>
    <script src="{{ asset('plugins/datatables/pdfmake.min.js') }}"></script>
    <script src="{{ asset('plugins/datatables/vfs_fonts.js') }}"></script>
    <script src="{{ asset('plugins/datatables/buttons.html5.min.js') }}"></script>
    <script src="{{ asset('plugins/datatables/buttons.print.min.js') }}"></script>
    <script src="{{ asset('plugins/datatables/buttons.colVis.min.js') }}"></script>
    <script src="{{ asset('plugins/datatables/dataTables.responsive.min.js') }}"></script>
    <script src="{{ asset('plugins/datatables/responsive.bootstrap4.min.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.core.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.app.js') }}"></script>
    <script src="{{ asset('assets/js/handlebars.js') }}"></script>

    <script src="{{ asset('plugins/switchery/switchery.min.js') }}"></script>
    <script src="{{ asset('plugins/bootstrap-tagsinput/js/bootstrap-tagsinput.min.js') }}"></script>
    <script src="{{ asset('plugins/select2/js/select2.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-select/js/bootstrap-select.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-filestyle/js/bootstrap-filestyle.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-touchspin/js/jquery.bootstrap-touchspin.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-maxlength/bootstrap-maxlength.min.js') }}" type="text/javascript"></script>
    <script type="text/javascript" src="{{ asset('assets/pages/jquery.form-advanced.init.js') }}"></script>

    <script>
        window.flag_activation = 0;
        function show_result(data)
        {
            $('#wallet-users-name').html(`Кошелек: <b>${data.user_name}</b>`);
            $('#wallet-users-money').html(`Денег на кошельке: <b>${data.money}</b> сум`);

            let res = data.user_id;
            let insert_place = $('#insert_place');
            insert_place.html(`
                <table class="table table-bordered" id="dealers-table">
                        <thead>
                        <tr>
                            <th>ID Перевода</th>
                            <th>Тип операции</th>
                            <th>Денег(сум)</th>
                            <th>Дата транзакции</th>
                        </tr>
                        </thead>
                    </table>`);
            show_data(res);

            $('#wallet-add-money').attr('data-user-id', res);
            $('#wallet-remove-money').attr('data-user-id', res);

        }

        function change_wallet(mode, money, user_id)
        {
            $.ajax({
                method: 'post',
                url   : '{{route('admin_api_wallet_money_operation')}}',
                data  : {
                    '_token' : '{{csrf_token()}}',
                    'money'  : money,
                    'user_id': user_id,
                    'mode'   : mode,
                },
                success: function (result) {
                    let data = JSON.parse(result);
                    if(data.state === 'success')
                    {
                        $('#wallet-users-money').html(`${data.message}<br>Денег на кошельке: <b>${data.money}</b> сум `);
                        window.flag_activation = 0;
                    }
                },
            });
        }

        $(document).ready(function () {
            $('#distributors_wallet_search').click(function () {
                let distributors_id = parseInt($(this).attr('data-distributor-id'));
                if(!isNaN(distributors_id) && distributors_id > 0)
                {
                    $.ajax({
                        method: 'post',
                        url   : '{{route('admin_api_wallet_search_users')}}',
                        data  : {
                            '_token'    : '{{ csrf_token() }}',
                            'mode'      : 'distributors',
                            'users_id'  : distributors_id,
                        },
                        success: function (result) {
                            let data = JSON.parse(result);
                            if(data.state === 'success')
                            {
                                show_result(data)
                            }
                        },
                    })
                }
            });


            $('#dealers_wallet_search').click(function () {
                let dealer_id = $(this).attr('data-dealer-id');

                if(!isNaN(dealer_id) && dealer_id > 0)
                {
                    $.ajax({
                        method: 'post',
                        url   : '{{route('admin_api_wallet_search_users')}}',
                        data  : {
                            '_token'    : '{{ csrf_token() }}',
                            'mode'      : 'distributors',
                            'users_id'  : dealer_id,
                        },
                        success: function (result) {
                            let data = JSON.parse(result);
                            if(data.state === 'success')
                            {
                                show_result(data)
                            }
                        },
                    })
                }
            });


            $('#wallet-add-money').click(function () {
                $(this).hide();
                if(window.flag_activation === 0)
                {
                    window.flag_activation = 1;
                    let user_id = $(this).attr('data-user-id');
                    let money   = $('#input-money-add').val();

                    change_wallet('add', money, user_id);
                }
                $(this).show()
            });

            $('#wallet-remove-money').click(function () {
                $(this).hide();
                if(window.flag_activation === 0)
                {
                    window.flag_activation = 1;
                    let user_id = $(this).attr('data-user-id');
                    let money   = $('#input-money-remove').val();

                    change_wallet('remove', money, user_id);
                }
                $(this).show();
            });

            $('#distributors_name').keyup(function(){
                let query = $(this).val();
                if(query !== '' && query.length > 1)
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
                                $('#distributors_wallet_search').attr('data-distributor-id', $(this).attr('data-id'));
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

            $('#dealers_name').keyup(function(){
                let query = $(this).val();
                if(query !== '' && query.length > 1)
                {
                    $.ajax({
                        url: "{{ route('admin_api_search_dealers') }}",
                        method: "POST",
                        data: {
                            name:query,
                            mode:'wallet',
                            _token: '{{ csrf_token() }}'
                        },
                        success:function(data){
                            $('#dealers_list').fadeIn();
                            $('#dealers_list').html(data);

                            $('.dealers_name_li').click( function(){
                                $('#dealers_name').val($(this).attr('data-id'));
                                $('#dealers_wallet_search').attr('data-dealer-id', $(this).attr('data-id'));
                                $('#dealers_list').fadeOut();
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

    <script>
        function show_data(title_id) {
            $('#distributors-by-titles').css('display', 'block');
            let table = $('#dealers-table').DataTable({
                language: {
                    "decimal":        "",
                    "emptyTable":     "Нет никаких данных",
                    "info":           "Показано с _START_ до _END_ записей, _TOTAL_ всего",
                    "infoEmpty":      "Показано с 0 до 0 записей, 0 всего",
                    "infoFiltered":   "(filtered from _MAX_ total entries)",
                    "infoPostFix":    "",
                    "thousands":      ",",
                    "lengthMenu":     "Показывать _MENU_ записей",
                    "loadingRecords": "Загрузка...",
                    "processing":     "Выполняется...",
                    "search":         "Поиск по дистрибьюторам:",
                    "zeroRecords":    "Ничего не найдено",
                    "paginate": {
                        "first":      "Первый",
                        "last":       "Последний",
                        "next":       "Вперёд",
                        "previous":   "Назад"
                    },
                    "aria": {
                        "sortAscending":  ": activate to sort column ascending",
                        "sortDescending": ": activate to sort column descending"
                    }
                },
                processing: true,
                serverSide: true,
                ajax: '{{ route('admin_api_wallet_search_histories') }}/'+title_id,
                columns: [
                    { data: 'id', name: 'id' },
                    { data: 'name', name: 'wallets_operations.name'},
                    { data: 'money', name: 'money'},
                    { data: 'created_at', name: 'created_at' },
                ],
                order: [[1, 'asc']],
            });
        }
    </script>

@endsection