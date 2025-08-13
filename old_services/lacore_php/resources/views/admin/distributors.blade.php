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
        <div class="col-md-12">
            <div class="card-box">
                <h4 class="header-title m-t-0 card-box-title">Объем покупок всех дистрибьюторов системы по месяцам в баллах</h4>

                <div class="text-center">
                    <div class="row">
                        <div class="col-6">
                            <div class="m-t-20 m-b-20">
                                <p class="text-uppercase font-13 font-600">Сделано баллов в текущем месяце</p>
                                <h3 class="m-b-0 text-primary-purple" id="personal_points">{{ $personal_points[count($personal_points) -1]['personal_points'] }}</h3>
                            </div>
                        </div>
                        <div class="col-6">
                            <div class="m-t-20 m-b-20">
                                <p class="text-uppercase font-13 font-600">Разница между текущим и предыдущим месяцами</p>
                                <h3 class="m-b-0 text-primary-purplet" id="personal_points_difference">Загрузка...</h3>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="chart m-t-30" id="line-chart"></div>
            </div>
        </div>
    </div>
    <!-- end row -->

    <div class="row">
        <div class="col-md-12">
            <div class="card-box">
                <h4 class="header-title m-t-0 card-box-title">Количество новых зарегистрированных дистрибьюторов системы по месяцам</h4>

                <div class="chart m-t-30" id="column-chart"></div>
            </div>
        </div>
    </div>

    <div class="row">
        <div class="col-12">
            <div class="card-box table-responsive">
                <h4 class="m-t-0 header-title card-box-title mb-3">Таблица со всеми дистрибьюторами системы LaCore (активные/деактивированные)</h4>
                <p class="text-muted font-13 m-b-30">
                    Список всех дистрибьюторов системы LaCore, а так же где они работают(ЯТТ). Хотите добавить нового дистрибьютора? Перейдите на страницу <a href="{{ route('admin_warehouses_add_form_page') }}">добавления</a>,
                </p>
                <div class="panel-body">
                    <table class="table table-bordered" id="dealers-table">
                        <thead>
                        <tr>
                            <th></th>
                            <th>ID</th>
                            <th>Имя дилера</th>
                            <th>LO(этот месяц)</th>
                            <th>Звание</th>
                            <th>Активен</th>
                            <th>Зарегистрирован</th>
                            <th></th>
                        </tr>
                        </thead>
                    </table>
                </div>
            </div>
        </div>
    </div> <!-- end row -->


    <div class="row">
        <div class="col-12">
            <div class="card-box table-responsive">
                <h4 class="m-t-0 header-title card-box-title mb-3"><span class="text-danger">Только активные</span> дистрибьюторы системы LaCore</h4>
                <p class="text-muted font-13 m-b-30">
                    Список всех активных дистрибьюторов системы LaCore, а так же где они работают(ЯТТ). Хотите добавить нового дистрибьютора? Перейдите на страницу <a href="{{ route('admin_warehouses_add_form_page') }}">добавления</a>,
                </p>
                <div class="panel-body">
                    <table class="table table-bordered" id="active-dealers-table">
                        <thead>
                        <tr>
                            <th></th>
                            <th>ID</th>
                            <th>Имя дилера</th>
                            <th>LO(этот месяц)</th>
                            <th>Звание</th>
                            <th>Зарегистрирован</th>
                            <th></th>
                        </tr>
                        </thead>
                    </table>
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

    <!-- Google Charts js -->
    <script type="text/javascript" src="https://www.google.com/jsapi"></script>
    <!-- Init -->

    <script>
        ! function($) {
            "use strict";

            let GoogleChart = function() {
                this.$body = $("body")
            };

            //creates line graph
            GoogleChart.prototype.createLineChart = function(selector, data, axislabel, colors) {
                var options = {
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

                var google_chart_data = google.visualization.arrayToDataTable(data);
                var line_chart = new google.visualization.LineChart(selector);
                line_chart.draw(google_chart_data, options);
                return line_chart;
            },

                GoogleChart.prototype.createColumnChart = function(selector, data, axislabel, colors) {
                    var options = {
                        fontName: 'Open Sans',
                        height: 400,
                        fontSize: 13,
                        chartArea: {
                            left: '5%',
                            width: '90%',
                            height: 350
                        },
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
                                fontSize: 13
                            }
                        },
                        colors: colors
                    };

                    var google_chart_data = google.visualization.arrayToDataTable(data);
                    var column_chart = new google.visualization.ColumnChart(selector);
                    column_chart.draw(google_chart_data, options);
                    return column_chart;
                },
                //init
                GoogleChart.prototype.init = function () {
                    let $this = this;

                    //creating line chart
                    let common_data = [
                        ['Год-Месяц', 'Личный объем'],
                            @foreach($personal_points as $point)
                        ['{{ mb_substr($point['year_month'], 0, 4).'-'.mb_substr($point['year_month'], 4) }}', {{ $point['personal_points'] }}],
                        @endforeach

                    ];
                    $this.createLineChart($('#line-chart')[0], common_data, 'Личный объем дистрибьюторов', ['#9c27b0']);

                    let column_data = [
                        ['Год', 'Количество регистраций'],
                            @foreach($registrations as $registration)
                        ['{{mb_substr($registration['year_month'], 0, 4).'-'.mb_substr($registration['year_month'], 4)}}',  {{$registration['count']}}],
                        @endforeach


                    ];
                    $this.createColumnChart($('#column-chart')[0], column_data, 'Регистраций дистрибьюторов', ['#3f51b5']);

                    //on window resize - redrawing all charts
                    $(window).on('resize', function() {
                        $this.createLineChart($('#line-chart')[0], common_data, 'Личный объем дистрибьюторов', ['#9c27b0']);
                        $this.createColumnChart($('#column-chart')[0], column_data, 'Регистраций дистрибьюторов', ['#3f51b5']);
                    });
                },
                //init GoogleChart
                $.GoogleChart = new GoogleChart, $.GoogleChart.Constructor = GoogleChart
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


    <script>
        $.ajax({
            method: "GET",
            url: "{{ route('ajax_distributors_difference_personal_points') }}",
            data: { command: '', _token: '{{ csrf_token() }}' },
            success: function (result) {
                const data = JSON.parse(result);
                const block = $('#personal_points_difference');

                if(data.count >= 0)
                {
                    block.addClass('text-success');
                    block.html(`<i class="mdi mdi-arrow-up"></i> ${Math.abs(data.difference)}%`);
                }
                else
                {
                    block.addClass('text-danger')
                    block.html(`<i class="mdi mdi-arrow-down"></i> ${Math.abs(data.difference)}%`);
                }
            }
        });

    </script>


    <script id="details-dealers" type="text/x-handlebars-template">
        @verbatim
        <table class="table details-table" id="purchases-{{id}}">
            <thead>
            <tr>
                <th>Название Склада(ЯТТ)</th>
                <th>Регион склада</th>
            </tr>
            </thead>
        </table>
        @endverbatim
    </script>


    <script id="active-details-dealers" type="text/x-handlebars-template">
        @verbatim
        <table class="table details-table" id="purchases-{{id}}">
            <thead>
            <tr>
                <th>Название Склада(ЯТТ)</th>
                <th>Регион склада</th>
            </tr>
            </thead>
        </table>
        @endverbatim
    </script>

    <script>
        $(document).ready(function () {
            let template = Handlebars.compile($("#details-dealers").html());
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
                ajax: '{{ route('admin_api_distributors') }}',
                columns: [
                    {
                        "className":      'details-control',
                        "orderable":      false,
                        "searchable":     false,
                        "data":           null,
                        "defaultContent": ''
                    },
                    { data: 'id', name: 'users.id' },
                    { data: 'full_name', name: 'users.full_name' },
                    { data: 'points', name: 'points' , "orderable":      false,
                        "searchable":     false,},
                    { data: 'last_titles', name: 'users.last_titles', searchable: false, className: 'users_status_name', },
                    { data: 'is_active', name: 'users.is_active' },
                    { data: 'created_at', name: 'users.created_at' },

                    { data: 'action', name: 'action', orderable: false, searchable: false },
                ],
                order: [[1, 'asc']],
            });


            // Add event listener for opening and closing details
            $('#dealers-table tbody').on('click', 'td.details-control', function () {
                var tr = $(this).closest('tr');
                var row = table.row(tr);
                var tableId = 'purchases-' + row.data().id;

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
                    ajax: data.details_url,
                    columns: [
                        {data: 'name', name: 'warehouses.name'},
                        {data: 'regions_id', name: 'warehouses.regions_id'}
                    ],
                    searching: false,
                    paging: false, info: false,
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
                })
            }
        });
    </script>

    <script>
        $(document).ready(function () {
            let template = Handlebars.compile($("#active-details-dealers").html());
            let table = $('#active-dealers-table').DataTable({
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
                ajax: '{{ route('admin_api_active_distributors') }}',
                columns: [
                    {
                        "className":      'details-control',
                        "orderable":      false,
                        "searchable":     false,
                        "data":           null,
                        "defaultContent": ''
                    },
                    { data: 'id', name: 'users.id' },
                    { data: 'full_name', name: 'users.full_name' },
                    { data: 'points', name: 'points' , "orderable":      false,
                        "searchable":     false,},
                    { data: 'last_titles', name: 'users.last_titles', searchable: false, className: 'users_status_name', },
                    { data: 'created_at', name: 'users.created_at' },

                    { data: 'action', name: 'action', orderable: false, searchable: false },
                ],
                order: [[1, 'asc']],
            });


            // Add event listener for opening and closing details
            $('#active-dealers-table tbody').on('click', 'td.details-control', function () {
                var tr = $(this).closest('tr');
                var row = table.row(tr);
                var tableId = 'purchases-' + row.data().id;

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
                    ajax: data.details_url,
                    columns: [
                        {data: 'name', name: 'warehouses.name'},
                        {data: 'regions_id', name: 'warehouses.regions_id'}
                    ],
                    searching: false,
                    paging: false, info: false,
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
                })
            }
        });
    </script>

@endsection