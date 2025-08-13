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
                <h4 class="header-title m-t-0 card-box-title">График Ваших бонусов в сумах по месяцам</h4>

                <div class="text-center">
                    <div class="row">
                        <div class="col-6">
                            <div class="m-t-20 m-b-20">
                                <p class="text-uppercase font-13 font-600">Ваша последняя зарплата</p>
                                <h3 class="m-b-0 text-primary-purple" id="personal_points">{{ $last_salary }} сум</h3>
                            </div>
                        </div>
                        <div class="col-6">
                            <div class="m-t-20 m-b-20">
                                <p class="text-uppercase font-13 font-600">Самая высокая зарплата</p>
                                <h3 class="m-b-0 text-primary-purple" id="personal_points_difference">
                                    {{ number_format($max_salary->max, 0) }} сум
                                    <small>
                                        ({{ mb_substr($max_salary->year_month, 0, 4).'-'.mb_substr($max_salary->year_month, 4) }})
                                    </small>
                                </h3>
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
        <div class="col-12">
            <div class="card-box table-responsive" >
                <h4 class="m-t-0 header-title card-box-title mb-4"><b>Таблица с вашими бонусами</b></h4>
                <p class="text-muted font-13 m-b-30">
                    Таблица с вашими бонусами, структурным объемом, групповым и личным
                </p>
                <div class="panel-body">
                    <table class="table table-bordered" id="salary-table">
                        <thead>
                        <tr>
                            <th>Ф.И.О</th>
                            <th>ЛО</th>
                            <th>СО</th>
                            <th>РО</th>
                            <th>Звание</th>
                            <th>Бонус</th>
                            <th>Деньги</th>
                            <th>Дата</th>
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
                //init
                GoogleChart.prototype.init = function () {
                    let $this = this;

                    //creating line chart
                    let common_data = [
                        ['Год-Месяц', 'Ваш бонус в сумах'],
                            @foreach($salary_histories as $salary)
                        ['{{ mb_substr($salary['year_month'], 0, 4).'-'.mb_substr($salary['year_month'], 4) }}', {{ $salary['max'] }}],
                        @endforeach

                    ];
                    $this.createLineChart($('#line-chart')[0], common_data, 'Ваши бонусы в сумах', ['#9c27b0']);

                    //on window resize - redrawing all charts
                    $(window).on('resize', function() {
                        $this.createLineChart($('#line-chart')[0], common_data, 'Ваши бонусы в сумах', ['#9c27b0']);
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
            let table = $('#salary-table').DataTable({
                dom: 'lBfrtip',
                buttons: [
                    'excel', 'pdf',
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
                    "search":         "Поиск по дилерам:",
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
                ajax: '{{ route('distributor_api_salary_list') }}',
                columns: [
                    { data: 'full_name', name: 'users.full_name' },
                    { data: 'personal_points', name: 'users_states_histories.personal_points', searchable:  false },
                    { data: 'structure_points', name: 'users_states_histories.structure_points', searchable:  false },
                    { data: 'group_points', name: 'users_states_histories.group_points', searchable:  false },
                    { data: 'name', name: 'users_titles.name', className: 'users_status_name', },
                    { data: 'bonus_sum', name: 'bonus_sum', orderable: false, searchable:  false},
                    { data: 'money_sum', name: 'money_sum', orderable: false, searchable:  false},
                    { data: 'year_month', name: 'users_states_histories.year_month', },
                ],
                order: [[1, 'asc']],
            });
        });
    </script>



@endsection