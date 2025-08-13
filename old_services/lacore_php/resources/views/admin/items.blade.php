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
    @if(Auth::user()->roles_id == 1 || Auth::user()->roles_id == 4)
    <div class="row">
        <div class="col-md-12">
            <div class="card-box">
                <h4 class="header-title m-t-0 card-box-title">Статистика продаж товаров</h4>

                <div class="text-center">
                    <div class="row">
                        <div class="col-4">
                            <div class="m-t-20 m-b-20">
                                <p class="text-uppercase font-13 font-600">Дилерам отгружено</p>
                                <h3 class="m-b-0 text-primary-purple" id="items_from_main">Загрузка...</h3>
                            </div>
                        </div>
                        <div class="col-4">
                            <div class="m-t-20 m-b-20">
                                <p class="text-uppercase font-13 font-600">Дистрибьюторам продано</p>
                                <h3 class="m-b-0 text-primary-purple" id="items_to_distributors">Загрузка...</h3>
                            </div>
                        </div>
                        <div class="col-4">
                            <div class="m-t-20 m-b-20">
                                <p class="text-uppercase font-13 font-600">Дилерам отгружено на сумму</p>
                                <h3 class="m-b-0 text-primary-purple" id="money_items_from_main"></h3>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="chart m-t-30" id="line-chart"></div>
            </div>
        </div>
    </div>
    @endif
    <!-- end row -->

    <div class="row">
        <div class="col-md-12">
            <div class="card-box">
                <h4 class="header-title m-t-0 card-box-title">Самые продаваемые товары дистрибьютором по месяцам</h4>

                <div class="chart m-t-30" id="column-chart"></div>
            </div>
        </div>
    </div>


    <div class="row">
        <div class="col-12">
            <div class="card-box table-responsive">
                <h4 class="m-t-0 header-title card-box-title mb-3">Все товары LaCore</h4>
                <p class="text-muted font-13 m-b-30">
                    Список всех товаров LaCore. @if(Auth::user()->roles_id == 1)Хотите добавить новый товар? Перейдите на страницу <a href="{{ route('admin_items_add_form_page') }}">добавления</a>@endif
                </p>
                @if(Session::has('status'))
                    <h5 class="mt-4 mb-5" style="color: @if(Session::get('status') == 'success') green @else red @endif">
                        {{ Session::get('message') }}
                    </h5>
                @endif
                <div class="panel-body">
                    <table class="table table-bordered" id="customers-table">
                        <thead>
                        <tr>
                            <th>Название товара</th>
                            <th>Код товара</th>
                            <th>Баллы</th>
                            <th>Цена(сум)</th>
                            <th>Добавлен</th>
                            @if(Auth::user()->roles_id == 1)<th></th>@endif
                        </tr>
                        </thead>
                    </table>
                </div>
            </div>
        </div>
    </div> <!-- end row -->

    @if($deleted_items > 0 && Auth::user()->roles_id == 1)
    <div class="row">
        <div class="col-12">
            <div class="card-box table-responsive">
                <h4 class="m-t-0 header-title card-box-title mb-3">Удаленные товары</h4>
                <p class="text-muted font-13 m-b-30">
                    Список всех товаров в базе данных, которые были удалены. Хотите восстановить товар? Тогда нажмите кнопку "Восстановить"</a>
                </p>
                <div class="panel-body">
                    <table class="table table-bordered" id="deleted-items-table">
                        <thead>
                        <tr>
                            <th>Название товара</th>
                            <th>Код товара</th>
                            <th>Баллы</th>
                            <th>Цена(сум)</th>
                            <th>Добавлен</th>
                            <th></th>
                        </tr>
                        </thead>
                    </table>
                </div>
            </div>
        </div>
    </div> <!-- end row -->
    @endif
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
                //creates area graph
                GoogleChart.prototype.createAreaChart = function(selector, data, axislabel, colors) {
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
                            gridarea: {
                                color: '#f5f5f5',
                                count: 10
                            },
                            gridlines: {
                                color: '#f5f5f5'
                            },
                            minValue: 0
                        },
                        legend: {
                            position: 'top',
                            alignment: 'end',
                            textStyle: {
                                fontSize: 14
                            }
                        },
                        lineWidth: 2,
                        colors: colors
                    };

                    var google_chart_data = google.visualization.arrayToDataTable(data);
                    var area_chart = new google.visualization.AreaChart(selector);
                    area_chart.draw(google_chart_data, options);
                    return area_chart;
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

                    @if(Auth::user()->roles_id == 1 || Auth::user()->roles_id == 4)
                    //creating line chart
                    let common_data = [
                        ['Год-Месяц', 'Основной склад', 'Дистрибьюторам'],
                        @foreach($movements_items as $movement)
                        ['{{ mb_substr($movement['year_month'], 0, 4).'-'.mb_substr($movement['year_month'], 4) }}', {{ $movement['from_main'] }}, {{ $movement['to_distributors'] }}],
                        @endforeach

                    ];
                    $this.createLineChart($('#line-chart')[0], common_data, 'Всего отгружено товаров', ['#4ef6c1', '#6224e5']);
                    @endif

                    let column_data = [
                        ['Год', 'Продоваемые товары'],
                        @foreach($more_salable as $sale)
                        ['{{mb_substr($sale['year_month'], 0, 4).'-'.mb_substr($sale['year_month'], 4).' '.$sale['items_name']}}',  {{$sale['count']}}],
                        @endforeach


                    ];
                    $this.createColumnChart($('#column-chart')[0], column_data, '', ['#3f51b5']);

                    //on window resize - redrawing all charts
                    $(window).on('resize', function() {
                        @if(Auth::user()->roles_id == 1 || Auth::user()->roles_id == 4)
                        $this.createLineChart($('#line-chart')[0], common_data, 'Всего отгружено товаров', ['#4bd396', '#f5707a']);
                        @endif
                        $this.createColumnChart($('#column-chart')[0], column_data, '', ['#4bd396', '#f5707a', '#3ac9d6']);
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
        jQuery(document).ready(function () {
            /*
                Ajax data From main
             */
            @if(Auth::user()->roles_id == 1 || Auth::user()->roles_id == 4)
            $.ajax({
                method: "GET",
                url: "{{ route('ajax_movement_from_main') }}",
                data: {
                    command: '',
                    _token: '{{ csrf_token() }}'
                },
                success: function (result) {
                    const data = JSON.parse(result);
                    const block = $('#items_from_main');

                    if(data.difference >= 0)
                    {
                        block.addClass('text-success');
                        block.html(`<i class="mdi mdi-arrow-up"></i> ${data.from_main}(${data.from_main_previous})`);
                    }
                    else
                    {
                        block.addClass('text-danger');
                        block.html(`<i class="mdi mdi-arrow-down"></i> ${data.from_main}(${data.from_main_previous})`);
                    }
                }
            });

            $.ajax({
                method: "GET",
                url: "{{ route('ajax_movement_to_distributors') }}",
                data: {
                    command: '',
                    _token: '{{ csrf_token() }}'
                },
                success: function (result) {
                    const data = JSON.parse(result);
                    const block = $('#items_to_distributors');

                    if(data.difference >= 0)
                    {
                        block.addClass('text-success');
                        block.html(`<i class="mdi mdi-arrow-up"></i> ${data.to_distributors}(${data.to_distributors_previous})`);
                    }
                    else
                    {
                        block.addClass('text-danger')
                        block.html(`<i class="mdi mdi-arrow-down"></i> ${data.to_distributors}(${data.to_distributors_previous})`);
                    }
                }
            });

            $.ajax({
                method: "GET",
                url: "{{ route('ajax_movement_money_from_main') }}",
                data: {
                    command: '',
                    _token: '{{ csrf_token() }}'
                },
                success: function (result) {
                    const data = JSON.parse(result);
                    const block = $('#money_items_from_main');

                    block.html(` ${data.money} сум`)
                }
            });
            @endif
        });
    </script>


    <script src="{{ asset('assets/js/jquery.core.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.app.js') }}"></script>

    <script>
        $('#customers-table').DataTable({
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
            ajax: '{{ route('admin_api_items') }}',
            columns: [
                { data: 'name', name: 'name' },
                { data: 'code', name: 'code' },
                { data: 'points', name: 'points' },
                { data: 'price', name: 'price' },
                { data: 'created_at', name: 'created_at' },
                @if( Auth::user()->roles_id == 1){ data: 'action', name: 'action', orderable: false, searchable: false },@endif
            ],
            initComplete: function () {
                this.api().columns().every(function () {
                    var column = this;

                    //example for removing search field
                    // if (column.footer().className !== 'non_searchable') {
                        var input = document.createElement("input");
                        $(input).appendTo($(column.footer()).empty())
                            .keyup(function () {
                                column.search($(this).val(), false, false, true).draw();
                            });
                    // }
                });
            }
        });

        @if(Auth::user()->roles_id == 1)
        $('#deleted-items-table').DataTable({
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
            ajax: '{{ route('admin_api_deleted_items') }}',
            columns: [
                { data: 'name', name: 'name' },
                { data: 'code', name: 'code' },
                { data: 'points', name: 'points' },
                { data: 'price', name: 'price' },
                { data: 'created_at', name: 'created_at' },
                { data: 'action', name: 'action', orderable: false, searchable: false },
            ],
            initComplete: function () {
                this.api().columns().every(function () {
                    var column = this;

                    //example for removing search field
                    // if (column.footer().className !== 'non_searchable') {
                    var input = document.createElement("input");
                    $(input).appendTo($(column.footer()).empty())
                        .keyup(function () {
                            column.search($(this).val(), false, false, true).draw();
                        });
                    // }
                });
            }
        });
        @endif
    </script>

@endsection