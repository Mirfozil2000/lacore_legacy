@extends('layouts.app')

@section('css_include')
    <link href="{{ asset('plugins/datatables/dataTables.bootstrap4.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/datatables/buttons.bootstrap4.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/datatables/responsive.bootstrap4.min.css') }}" rel="stylesheet" type="text/css" />
    <link rel="shortcut icon" href="{{ asset('assets/images/favicon.ico') }}">
    <link href="{{ asset('assets/css/bootstrap.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/icons.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/metismenu.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/style.css') }}" rel="stylesheet" type="text/css" />
@endsection


@section('content_include')
    <div class="row">
        <div class="col-sm-12">

            <!-- meta -->
            <div class="profile-user-box">
                <div class="row">
                    <div class="col-sm-6">
                        <div class="media-body">
                            @if($user->is_active == false)
                                <h3 class="m-t-5 m-b-5 mb-4 text-danger">Пользователь деактивирован</h3>
                            @endif
                            <h4 class="m-t-5 m-b-5 font-18 ellipsis">{{ $user->full_name }}, #{{$user->id}}</h4>
                            <p class="font-14" style="margin-bottom: 0">Роль: <b>{{ $user->role->name }}</b></p>
                            @if($user->roles_id == 2)
                            <p class="font-14" style="margin-bottom: 0">Звание:
                                <b>{{ $user->states_by_date(YearMonth::previous()) == null ? "Пользователь не делал(а) быллы" : $user->states_by_date(YearMonth::previous())->title->name }}</b>
                                @if($user->qualification == true)
                                    <span class="text-danger">(Открыта Квалификация)</span>
                                @endif
                            </p>
                            <p class="font-14" style="margin-bottom: 0">
                                Личный Объем(текущий месяц): <b>{{ $user->point_by_date($year_month) != null ? $user->point_by_date($year_month)->personal_points : 0 }}</b>
                            </p>
                            <p class="font-14">
                                Работает на складе: <b>{!!   $user->warehouses != null ? '<a href="'.route('admin_warehouses_single_page', ['id' => $user->warehouses->warehouse->id]).'">'.$user->warehouses->warehouse->name.'</a>' : 'Не привязан к складу' !!}</b>
                            </p>
                            @elseif($user->roles_id == 3 || $user->roles_id == 5)
                            <p class="font-14" style="margin-bottom: 0">Склад дилера:
                                <b>{!! $user->warehouses == null ? "У дилера нет склада" : "<a href='".route('admin_warehouses_single_page', ['id' => $user->warehouses->warehouse->id])."'>".$user->warehouses->warehouse->name."</a>" !!}</b>
                            </p>
                            <p class="font-14"  style="margin-bottom: 0">
                                Товаров на складе: <b>{{  $user->warehouses == null ? 0 :  $user->warehouses->warehouse->count_items() }}</b>
                            </p>
                            <p class="font-14">
                                <span class="text-warning">На кошельке:</span> <b>{{ number_format($user->wallet->money, 0) }} сум</b>
                            </p>
                            @endif
                            <p class="m-b-0">Регион: <b>{{ $user->region != null ? $user->region->name : 'Отсутствует' }}</b></p>

                            @if($user->roles_id == 2)
                                    <p class="m-b-0">НЛО: <b>{{ $user->last_user_point() != null ? $user->last_user_point()->accumulative_personal_points : '0' }} б.</b></p>
                            @endif
                        </div>
                    </div>
                    <div class="col-sm-6">
                        <div class="text-right">
                            @if(Auth::user()->roles_id == 1)
                            <a href="{{ route('admin_users_edit_page', ['id' => $user->id]) }}" class="btn btn-success waves-effect waves-light">
                                <i class="mdi mdi-account-settings-variant m-r-5"></i> Редактировать пользователя
                            </a>
                            @endif
                            @if( ($user->roles_id == 3 || $user->roles_id == 4) && $user->warehouses != null && Auth::user()->roles_id == 1)
                            <a href="{{ route('admin_warehouses_edit_form_page', $user->warehouses->warehouse->id) }}" class="btn btn-primary waves-effect waves-light">
                                <i class="mdi mdi-account-settings-variant m-r-5"></i> Редактировать Склад дилера
                            </a>
                            @endif
                            @if($user->roles_id == 2)
                                <a class="btn btn-danger" href="{{route('admin_tree_view_page', ['start_id' => $user->id])}}">
                                    Дерево дистрибьютора
                                </a>
                                @foreach($user->point_by_count(3) as $i=>$point)
                                <p class="m-b-0 @if($i == 0) mt-2 @endif">
                                    Личный Объем({{ $point->year_month }}): <b>{{ $point->personal_points }}</b>
                                </p>
                                @endforeach
                            @endif
                        </div>
                    </div>
                </div>
            </div>
            <!--/ meta -->
        </div>
    </div>
    <!-- end row -->

    @if($user->roles_id == 2)
        <div class="row">
            <div class="col-lg-12">
                <div class="card-box">
                    <h4 class="header-title mt-0">История Титулов пользователя</h4>
                    <p>Чем выше линия, тем больше ранг</p>
                    <div class="panel-body">
                        @if(count($states_histories) > 0)
                        <div class="chart m-t-30" id="states-histories-line-chart"></div>
                        @else
                            <h6 class="text-center mt-5 mb-5" style="color:#4489e4">Пользователь не делал(а) баллов</h6>
                        @endif
                    </div>
                </div>
            </div>
        </div>
    @endif

    <div class="row">
        <div class="col-md-4">
            <!-- Personal-Information -->
            <div class="card-box">
                <h4 class="header-title mt-0 m-b-20">Информация о пользователе</h4>
                <div class="panel-body">
                    <hr/>

                    <div class="text-left">
                        @if($user->roles_id == 2)
                        <p class="font-14"><strong>Пригласил(а) :</strong> <span class="m-l-15">{!!   $user->parent() != null ? '<a href="'.route('admin_user_page', ['id' => $user->parent()->id]).'">'.$user->parent()->full_name.'</a>' : 'Отсутствует' !!}</span></p>
                        @endif
                        <p class="font-14"><strong>Полное имя :</strong> <span class="m-l-15">{{ $user->full_name }}</span></p>

                        <p class="font-14"><strong>Телефон :</strong><span class="m-l-15">{{ $user->phone != null ? $user->phone : 'Отсутствует' }}</span></p>

                        <p class="font-14"><strong>Логин :</strong> <span class="m-l-15">{{ $user->login }}</span></p>

                        <p class="ont-14"><strong>Регион :</strong> <span class="m-l-15">{{ $user->region != null ? $user->region->name : 'Отсутствует' }}</span></p>

                        <p class="font-14"><strong>Адрес :</strong> <span class="m-l-15">{{ $user->address!= null ? $user->address : 'Отсутствует' }}</span></p>

                        <p class="font-14"><strong>Паспорт :</strong> <span class="m-l-15">{{ $user->passport_serial!= null ? $user->passport_serial : 'Отсутствует' }}</span></p>

                        <p class="font-14"><strong>Дата регистрации :</strong> <span class="m-l-15">{{ $user->created_at != null ? $user->created_at : 'Отсутствует' }}</span></p>
                    </div>
                </div>
            </div>

            <!-- Personal-Information -->
            @if($user->roles_id == 2)
            <div class="card-box ribbon-box">
                <div class="ribbon ribbon-primary">Подписаны под дистрибьютором:</div>
                <div class="clearfix"></div>
                <div class="inbox-widget">
                    @foreach($user->get_children(5) as $child)
                    <a href="#">
                        <div class="inbox-item">
                            <a href="{{ route('admin_user_page', ['id' => $child->id]) }}" class="inbox-item-author">{{ mb_strlen($child->full_name) >= 28 ? mb_substr($child->full_name, 0, 28).'..' : $child->full_name }}</a>
                            <p class="inbox-item-text">{{ $child->role->name }}</p>
                            <p class="inbox-item-text">LO({{date('Y-m')}}) : {{ $child->point_by_date($year_month) != null ? $child->point_by_date($year_month)->personal_points : 0 }}</p>
                            <p class="inbox-item-text">NLO({{date('Y-m')}}): {{ $child->point_by_date($year_month) != null ? $child->point_by_date($year_month)->personal_points : 0 }}</p>
                            <p class="inbox-item-text">Подписчиков: {{ \App\User::where('parent_id', $child->id)->count() }}</p>

                            <p class="inbox-item-date m-t-10">
                                <button type="button" class="btn btn-icon btn-xs waves-effect waves-light btn-success">{{ date('Y-m-d', strtotime($child->created_at)) }}</button>
                            </p>
                        </div>
                    </a>
                    @endforeach
                </div>
                @if(count($user->get_children(5)) != 0)
                    <div class="d-flex justify-content-between">
                        <a href="{{ route('admin_distributors_children_page', ['parent_id' => $user->id]) }}" class="mt-4 btn btn-sm waves-effect waves-light btn-primary">Все подписчики</a>
                        <div>Всего: {{ $user->count_children() }}</div>
                    </div>
                @else
                    <p class="mt-4">Подписчиков нет</p>
                @endif
            </div>
            @elseif($user->roles_id == 3 || $user->roles_id == 5)
            <div class="card-box ribbon-box">
                <div class="ribbon ribbon-primary">Дистрибьюторы склада:</div>
                <div class="clearfix"></div>
                <div class="inbox-widget">
                    @foreach($user->get_distributors(5) as $child)
                        <a href="#">
                            <div class="inbox-item">
                                <a class="inbox-item-author" href="{{ route('admin_user_page', ['id' => $child->id]) }}">{{ mb_strlen($child->full_name) >= 28 ? mb_substr($child->full_name, 0, 28).'..' : $child->full_name }}</a>
                                <p class="inbox-item-text">{{ $child->role->name }}</p>
                                <p class="inbox-item-text">LO({{date('Y-m')}}) : {{ $child->point_by_date($year_month) != null ? $child->point_by_date($year_month)->personal_points : 0 }}</p>
                                <p class="inbox-item-text">NLO({{date('Y-m')}}): {{ $child->point_by_date($year_month) != null ? $child->point_by_date($year_month)->personal_points : 0 }}</p>
                                <p class="inbox-item-date m-t-10" style="top:0">
                                    <button type="button" class="btn btn-icon btn-xs waves-effect waves-light btn-success">{{ date('Y-m-d', strtotime($child->created_at)) }}</button>
                                </p>
                            </div>
                        </a>
                    @endforeach
                </div>
                @if(count($user->get_distributors(5)) != 0)
                    @if(Auth::user()->roles_id == 1)
                    <div class="d-flex justify-content-between">
                        <a href="{{ route('admin_dealers_distributors_page', $user->warehouses->warehouses_id) }}" class="mt-4 btn btn-sm waves-effect waves-light btn-primary">Все дистрибьюторы</a>
                        <div>Всего: {{ $user->count_distributors() }}</div>
                    </div>
                    @else
                        <div class="d-flex justify-content-between">
                            <div>Всего: {{ $user->count_distributors() }}</div>
                        </div>
                    @endif
                @else
                    <p class="mt-4">Подписчиков нет</p>
                @endif
            </div>
            @endif
        </div>

        <div class="col-md-8">
            @if($user->roles_id == 2)
            <div class="row">
                <div class="col-md-12">
                    <div class="card-box">
                        <h4 class="header-title m-t-0">Личный объем пользователя</h4>

                        @if(count($personal_points) == 0)
                            <h6 class="text-center mt-5 mb-5" style="color:#4489e4">Пользователь никогда не делал(а) баллов</h6>
                        @else
                        <div class="chart m-t-30" id="line-chart"></div>
                        @endif
                    </div>
                </div>
            </div>
            @elseif($user->roles_id >= 3)
                <div class="row">
                    <div class="col-md-12">
                        <div class="card-box">
                            <h4 class="header-title m-t-0">Продано товаров дилером</h4>
                            @if(count($items_sold) == 0)
                                <h6 class="text-center mt-5 mb-5" style="color:#4489e4">Дилер не продавал(а) товаров</h6>
                            @else
                            <div class="chart m-t-30" id="line-chart"></div>
                            @endif
                        </div>
                    </div>
                </div>
            @endif

            <div class="card-box">
                <div class="table-responsive">
                    @if($user->roles_id >= 3 && $user->warehouses != null )
                        <h5 class="text-custom mb-5 d-flex justify-content-between">
                            <span>Оставшиеся товары дилера</span>
                            <span style="color:#727272;">На кошельке: <b>{{ number_format($user->wallet->money, 0) }} сум</b></span>
                        </h5>

                    <table class="table table-bordered" id="items-table">
                        <thead>
                        <tr>
                            <th>Название товара</th>
                            <th>Код товара</th>
                            <th>Осталось</th>
                        </tr>
                        </thead>
                    </table>
                    <div style="padding: 0 15px;font-size: 1.1em;margin-top:5px;">
                        Товаров на сумму: <b>{{ number_format($items_money, 0) }} сум</b>
                    </div>
                    @elseif($user->roles_id == 2)
                    <h5 class="text-custom mb-5 d-flex justify-content-between">
                        <span>Заказы дистрибьютора </span>
                    </h5>
                        <table class="table table-bordered" id="distributors-orders-table">
                            <thead>
                            <tr>
                                <th></th>
                                <th>#Заказа</th>
                                <th>Кол. Тов.</th>
                                <th>Баллы</th>
                                <th>Место заказа(ЯТТ)</th>
                                <th>Дата заказа</th>
                            </tr>
                            </thead>
                        </table>
                    @endif
                </div>
            </div>

        </div>
        <!-- end col -->
    </div>
    <!-- end row -->
@endsection

@section('javascript_include')
    <script src="{{ asset('assets/js/modernizr.min.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.min.js') }}"></script>
    <script src="{{ asset('assets/js/tether.min.js') }}"></script><!-- Tether for Bootstrap -->
    <script src="{{ asset('assets/js/bootstrap.min.js') }}"></script>
    <script src="{{ asset('assets/js/metisMenu.min.js') }}"></script>
    <script src="{{ asset('assets/js/waves.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.slimscroll.js') }}"></script>

    <script src="{{ asset('plugins/waypoints/jquery.waypoints.min.js') }}"></script>
    <script src="{{ asset('plugins/counterup/jquery.counterup.min.js') }}"></script>
    <script src="{{ asset('plugins/jquery-sparkline/jquery.sparkline.min.js') }}"></script>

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
    <script src="{{ asset('assets/js/handlebars.js') }}"></script>

    <script src="{{ asset('assets/js/jquery.core.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.app.js') }}"></script>


    <!-- Google Charts js -->
    <script type="text/javascript" src="https://www.google.com/jsapi"></script>
    @if($user->roles_id == 2)
    <script type="text/javascript" src="https://www.gstatic.com/charts/loader.js"></script>
    @endif
    <!-- Init -->
    @if( ($user->roles_id == 2 && count($personal_points) > 0) ||  ($user->roles_id >= 3 && count($items_sold) > 0))
    <script>
          ! function($) {
            "use strict";

            @if(count($states_histories) > 0)
            google.charts.load('current', {'packages':['corechart']});
            google.charts.setOnLoadCallback(drawChart);

            function drawChart() {
                let dataTable = new google.visualization.DataTable();
                dataTable.addColumn('string', 'Год-Месяц');
                dataTable.addColumn('number', 'Статус');
                // A column for custom tooltip content
                dataTable.addColumn({'type': 'string', 'role': 'tooltip', 'p': {'html': true}});
                dataTable.addRows([
                    @foreach($states_histories as $state)
                    [
                        '{{ $state['year_month'] }}',
                         {{ $state['num'] }},
                        '<div style="padding:10px; font-size:14px; width:300px"><b>Месяц: </b>{{$state['data']['date']}}<br><b>Звание:</b> {{$state['data']['title']}}<br><b>Групповой объем:</b> {{$state['data']['go']}}<br><b>Структурный объем</b>: {{$state['data']['so']}}<br><b>Личный объем:</b> {{$state['data']['lo']}}<br><b>Выплата в баллах:</b> {{ $state['data']['bonus'] }}</div>'
                    ],
                    @endforeach

                ]);

                let options = {
                    tooltip: {isHtml: true},
                    legend: 'none'
                };
                let chart = new google.visualization.ColumnChart(document.getElementById('states-histories-line-chart'));
                chart.draw(dataTable, options);
            }
            @endif

            let GoogleChart = function() {
                this.$body = $("body")
            };
            //creates line graph
                GoogleChart.prototype.createLineChart = function(selector, data, axislabel, colors) {
                    let options = {
                        fontName: 'Open Sans',
                        height: 340,
                        curveType: 'function',
                        fontSize: 14,
                        chartArea: {
                            left: '5%',
                            width: '90%',
                            height: 300
                        },
                        pointSize: 4,
                        tooltip: {
                            textStyle: {
                                fontName: 'Open Sans',
                                fontSize: 14
                            }
                        },
                        vAxis: {
                            title: axislabel,
                            titleTextStyle: {
                                fontSize: 14,
                                italic: false
                            },
                            gridlines:{
                                color: '#f5f5f5',
                                count: 10
                            },
                            minValue: 0
                        },
                        legend: {
                            position: 'top',
                            alignment: 'center',
                            textStyle: {
                                fontSize: 14
                            }
                        },
                        lineWidth: 3,
                        colors: colors
                    };

                    let google_chart_data = google.visualization.arrayToDataTable(data);
                    let line_chart = new google.visualization.LineChart(selector);
                    line_chart.draw(google_chart_data, options);
                    return line_chart;
                },
                //init
                GoogleChart.prototype.init = function () {
                    let $this = this;

                    @if($user->roles_id == 2)
                    //creating line chart
                    let common_data = [
                        ['Год-Месяц', 'Личный объем'],
                        @foreach($personal_points as $point)
                        [
                            '{{ mb_substr($point['year_month'], 0, 4).'-'.mb_substr($point['year_month'], 4) }}',
                            {{ $point['points'] }}
                        ],
                        @endforeach
                    ];
                    @elseif($user->roles_id >= 3)
                    let common_data = [
                            ['Год-Месяц', 'Продано товаров'],
                                    @foreach($items_sold as $sold)
                            ['{{ mb_substr($sold['year_month'], 0, 4).'-'.mb_substr($sold['year_month'], 4) }}', {{ $sold['count'] }}],
                                @endforeach

                    ];
                    @endif

                    $this.createLineChart($('#line-chart')[0], common_data, '', ['#e52b4c']);
                    //on window resize - redrawing all charts
                    $(window).on('resize', function() {
                        $this.createLineChart($('#line-chart')[0], common_data, '', ['#f5707a']);
                    });
                },
                //init GoogleChart
                $.GoogleChart = new GoogleChart, $.GoogleChart.Constructor = GoogleChart;
        }(window.jQuery),

            //initializing GoogleChart
            function($) {
                "use strict";
                //loading visualization lib - don't forget to include this
                google.load("visualization", "1", {packages:["corechart"]});
                //after finished load, calling init method
                google.setOnLoadCallback(function() {$.GoogleChart.init();});
            }(window.jQuery);
    </script>
    @endif

    <!----------------------------------------------------------------------------------
        Таблица Товаров Дистрибьютора (заказы) и Дилера
    ----------------------------------------------------------------------------------->
    <script id="details-distributors-orders" type="text/x-handlebars-template">
        @verbatim
        <table class="table details-table" id="purchases-{{id}}">
            <thead>
            <tr>
                <th>Название товара</th>
                <th>Код товара</th>
                <th>Акционный</th>
                <th>Количество</th>
                <th>Цена(за единицу)</th>
            </tr>
            </thead>
        </table>
        @endverbatim
    </script>
    <script>
        $( document ).ready(function() {
            @if($user->roles_id >= 3 && $user->warehouses != null )
            $('#items-table').DataTable({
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
                    "search":         "Поиск:",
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
                ajax: '{{ route('admin_api_detail_warehouses', ['id' => $user->warehouses->warehouse->id]) }}',
                columns: [
                    { data: 'name', name: 'name' },
                    { data: 'code', name: 'code' },
                    { data: 'count', name: 'count' },
                ],
                initComplete: function () {
                    this.api().columns().every(function () {
                        let column = this;

                        //example for removing search field
                        // if (column.footer().className !== 'non_searchable') {
                        let input = document.createElement("input");
                        $(input).appendTo($(column.footer()).empty())
                            .keyup(function () {
                                column.search($(this).val(), false, false, true).draw();
                            });
                        // }
                    });
                }
            });
            @elseif($user->roles_id == 2)
            let template = Handlebars.compile($("#details-distributors-orders").html());
            let table = $('#distributors-orders-table').DataTable({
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
                    "search":         "Поиск по Складам(ЯТТ):",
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
                ajax: '{{ route('admin_api_distributors_orders', ['id' => $user->id]) }}',
                columns: [
                    {
                        "className":      'details-control',
                        "orderable":      false,
                        "searchable":     false,
                        "data":           null,
                        "defaultContent": ''
                    },
                    { data: 'id', name: 'distributors_orders.id' },
                    { data: 'quantity', name: 'quantity',"orderable":      false,
                        "searchable":     false, },
                    { data: 'points', name: 'points' ,"orderable":      false,
                        "searchable":     false,},
                    { data: 'warehouses', name: 'warehouses', "orderable":      false,
                        "searchable":     false, },
                    { data: 'created_at', name: 'distributors_orders.created_at' },
                ],
                // order: [[1, 'asc']],
            });


            // Add event listener for opening and closing details
            $('#distributors-orders-table tbody').on('click', 'td.details-control', function () {
                let tr = $(this).closest('tr');
                let row = table.row(tr);
                let tableId = 'purchases-' + row.data().id;

                if (row.child.isShown()) {
                    // This row is already open - close it
                    row.child.hide();
                    tr.removeClass('shown');
                } else {
                    // Open this row
                    row.child(template(row.data())).show();
                    initTable(tableId, row.data());
                    console.log(row.data());
                    tr.addClass('shown');
                    tr.next().find('td').addClass('no-padding bg-gray');
                }
            });

            function initTable(tableId, data) {
                $('#' + tableId).DataTable({
                    processing: true,
                    serverSide: true,
                    paging: false, info: false,
                    search: false,
                    searchable: false,
                    ajax: data.details_url,
                    columns: [
                        {data: 'name', name: 'name', 'orderable': false, 'searchable': false},
                        {data: 'code', name: 'code', 'orderable': false, 'searchable': false},
                        {data: 'promotion', name: 'code', 'orderable': false, 'searchable': false},
                        {data: 'quantity', name: 'quantity'},
                        {data: 'price', name: 'price'}
                    ],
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
                        "search":         "Поиск по товарам:",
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
                })
            }
            @endif
        });
    </script>
@endsection