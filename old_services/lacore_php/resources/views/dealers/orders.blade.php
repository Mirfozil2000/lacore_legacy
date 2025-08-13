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
                <h4 class="header-title m-t-0 card-box-title">Количество транзакций сделанных складом дистрибьюторам</h4>

                <div class="text-center">
                    <div class="row">
                        <div class="col-6">
                            <div class="m-t-20 m-b-20">
                                <p class="text-uppercase font-13 font-600">В текущем месяце</p>
                                <h3 class="m-b-0 text-primary-purple" id="personal_points">{{ $orders_now }} транзакций</h3>
                            </div>
                        </div>
                        <div class="col-6">
                            <div class="m-t-20 m-b-20">
                                <p class="text-uppercase font-13 font-600">В предыдущем месяце</p>
                                <h3 class="m-b-0 text-primary-purple" id="personal_points_difference">{{ $orders_previous }} транзакций</h3>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="chart m-t-30" id="line-chart"></div>
            </div>
        </div>
    </div>


    <div class="row">
        <div class="col-md-12">
            <div class="card-box">
                <h4 class="header-title m-t-0 card-box-title">Количество проданных товаров дистрибьюторам вашего склада</h4>

                <div class="chart m-t-30" id="column-chart"></div>
            </div>
        </div>
    </div>

    <div class="row">
        <div class="col-12">
            <div class="card-box table-responsive">
                <h4 class="m-t-0 header-title card-box-title mb-3">Все заказы дилера {{ Auth::user()->full_name }}</h4>
                <p class="text-muted font-13 m-b-30">
                    Таблица ниже содержит все заказы дилера {{ Auth::user()->full_name }} в системе LaCore. Нажав кнопку 'подробнее', вы получите детальную информацию по данному заказу
                </p>
                <div class="panel-body">
                    <table class="table table-bordered" id="transactions-table">
                        <thead>
                        <tr>
                            <th></th>
                            <th>ID Заказа</th>
                            <th>Кому</th>
                            <th>Сколько товаров</th>
                            <th>Баллы</th>
                            <th>На сумму</th>
                            <th>Дата</th>
                            <th>Статус</th>
                            <th>Действие</th>
                        </tr>
                        </thead>
                    </table>
                    <p style="padding: 15px;color: red;font-weight: 500;">*цена со звездочкой означает приблизительную цену, т.е. в старой системе не была указана цена за товар на момент транзакции. Цена за товар была установлена на текущее значение в системе</p>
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
                        ['Год-Месяц', 'Количество транзакций дистрибьюторам'],
                        @foreach($orders as $order)
                        ['{{ mb_substr($order['year_month'], 0, 4).'-'.mb_substr($order['year_month'], 4) }}', {{ $order['count'] }}],
                        @endforeach

                    ];
                    $this.createLineChart($('#line-chart')[0], common_data, 'Количество транзакций дистрибьюторам', ['#ff5722']);

                    let column_data = [
                        ['Год', 'Продано товаров дистрибьюторам'],
                        @foreach($orders_items as $orders_item)
                        ['{{mb_substr($orders_item['year_month'], 0, 4).'-'.mb_substr($orders_item['year_month'], 4)}}',  {{$orders_item['count']}}],
                        @endforeach
                    ];
                    $this.createColumnChart($('#column-chart')[0], column_data, 'Продано товаров дистрибьюторам', ['#2196f3']);

                    //on window resize - redrawing all charts
                    $(window).on('resize', function() {
                        $this.createLineChart($('#line-chart')[0], common_data, 'Количество заказов', ['#ff5722']);
                        $this.createColumnChart($('#column-chart')[0], column_data, 'Количество товаров', ['#2196f3']);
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


    <script id="details-transaction" type="text/x-handlebars-template">
        @verbatim
        <table class="table details-table" id="purchases-{{id}}">
            <thead>
            <tr>
                <th>Код</th>
                <th>Название</th>
                <th>Акционный</th>
                <th>Баллы</th>
                <th>Цена</th>
                <th>Количество</th>
            </tr>
            </thead>
        </table>
        @endverbatim
    </script>


    <script>
        $(document).ready(function () {
            let template = Handlebars.compile($("#details-transaction").html());
            let table = $('#transactions-table').DataTable({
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
                ajax: '{{ route('dealer_api_orders_all') }}',
                columns: [
                    {
                        "className":      'details-control',
                        "orderable":      false,
                        "searchable":     false,
                        "data":           null,
                        "defaultContent": ''
                    },
                    { data: 'id', name: 'distributors_orders.id' },
                    { data: 'full_name', name: 'users.full_name'},
                    { data: 'quantity', name: 'quantity', searchable: false, orderable: false,},
                    { data: 'points', name: 'points', searchable: false, orderable: false,},
                    { data: 'sum', name: 'sum', searchable: false, orderable: false, },
                    { data: 'created_at', name: 'distributors_orders.created_at' },
                    { data: 'distributors_orders_status_id', name: 'distributors_orders.distributors_orders_status_id', render : function(data, type, row)
                        {
                            if(data === 'Отгружен')
                                return '<span class="text-success" style="font-weight: bold">'+data+'</span>';
                            else
                                return '<span class="text-warning" style="font-weight: bold">'+data+'</span>';
                        }
                    },
                    { data: 'action', name: 'action', orderable: false, searchable: false },
                ],
                order: [[1, 'asc']],
            });


            // Add event listener for opening and closing details
            $('#transactions-table tbody').on('click', 'td.details-control', function () {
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
                        {data: 'code', name: 'items.code'},
                        {data: 'name', name: 'items.name'},
                        {data: 'promotion', name: 'distributors_orders_items.promotion'},
                        {data: 'points', name: 'distributors_orders_items.points'},
                        {data: 'price', name: 'distributors_orders_items.price'},
                        {data: 'quantity', name: 'distributors_orders_items.quantity'}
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