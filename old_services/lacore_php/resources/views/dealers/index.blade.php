@extends('layouts.app')

@section('css_include')
    <link rel="shortcut icon" href="{{ asset('assets/images/favicon.ico') }}">
    <link href="{{ asset('plugins/c3/c3.min.css') }}" rel="stylesheet" type="text/css"  />
    <link href="{{ asset('assets/css/bootstrap.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/icons.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/metismenu.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/style.css') }}" rel="stylesheet" type="text/css" />
@endsection


@section('content_include')
<div class="row">
    <div class="col-lg-3 col-md-6">
        <div class="card-box widget-box-two widget-two-custom text-white dealer-box-information" >
            <div class="wigdet-two-content">
                <p class="m-0 text-uppercase font-bold font-secondary text-overflow" title="Statistics">Продаж на сумму(дистр)</p>
                <h2 class="font-600 custom-font-size text-white"><span data-plugin="counterup">{{ number_format($profit_orders, 0) }}</span> сум</h2>
                <p class="m-0">Дата: {{ date('M') }} {{ date('Y') }}</p>
            </div>
        </div>
    </div><!-- end col -->

    <div class="col-lg-3 col-md-6">
        <div class="card-box widget-box-two widget-two-custom text-white  dealer-box-information">
            <div class="wigdet-two-content">
                <p class="m-0 text-uppercase font-bold font-secondary text-overflow" title="Statistics">Новых дистрибьюторов</p>
                <h2 class="font-600  custom-font-size text-white"><span><i class="mdi mdi-arrow-up"></i></span> <span data-plugin="counterup">{{ $distributors_count }}</span></h2>
                <p class="m-0">Дата: {{ date('M') }} {{ date('Y') }}</p>
            </div>
        </div>
    </div><!-- end col -->

    <div class="col-lg-3 col-md-6">
        <div class="card-box widget-box-two widget-two-custom text-white dealer-box-information" >
            <div class="wigdet-two-content">
                <p class="m-0 text-uppercase font-bold font-secondary text-overflow" title="Statistics">Количество транзакций(Дистр)</p>
                <h2 class="font-600  custom-font-size text-white"><span><i class="mdi mdi-arrow-up"></i></span> <span data-plugin="counterup">{{ $transactions }}</span></h2>
                <p class="m-0">Дата: {{ date('M') }} {{ date('Y') }}</p>
            </div>
        </div>
    </div><!-- end col -->

    <div class="col-lg-3 col-md-6 ">
        <div class="card-box widget-box-two widget-two-custom text-white dealer-box-information">
            <div class="wigdet-two-content">
                <p class="m-0 text-uppercase font-bold font-secondary text-overflow" title="Statistics">Товаров на складе</p>
                <h2 class="font-600  custom-font-size text-white" id="difference_amount">{{ $dealer_count_items }} ед.</h2>
                <p class="m-0">Дата: {{ date('M') }} {{ date('Y') }}</p>
            </div>
        </div>
    </div><!-- end col -->
</div>
<!-- end row -->


<div class="row">
    <div class="col-lg-12">
        <div class="card-box">
            <h4 class="header-title m-t-0 card-box-title">Поступление товаров с основного склада и продажа дистрибьюторам</h4>

            <div class="text-center">
                <div class="row">
                    <div class="col-6">
                        <div class="m-t-20 m-b-20">
                            <p class="text-uppercase font-13 font-600">Продано товаров дистрибьюторам</p>
                            <h3 class="m-b-0 text-primary-purple" title=""> {{ $items_sold_distributors }} штук(и)</h3>
                        </div>
                    </div>
                    <div class="col-6">
                        <div class="m-t-20 m-b-20">
                            <p class="text-uppercase font-13 font-600">Получено товаров от основного склада</p>
                            <h3 class="m-b-0 text-primary-purple" title=""> {{ $items_get_from_main_warehouses }} штук(и)</h3>
                        </div>
                    </div>
                </div>
            </div>

            <div class="chart m-t-30" id="transactions-line-chart"></div>
        </div>
    </div>

    <div class="col-lg-12">
        <div class="card-box">
            <h4 class="header-title m-t-0  card-box-title">Продано товаров дистрибьюторам и куплено товаров с основного склада</h4>
            <div class="chart m-t-30" id="transaction-money-line-chart"></div>
        </div>
    </div>


    <div class="col-lg-12">
        <div class="card-box">
            <h4 class="m-t-0 header-title  card-box-title">Последнии регистрации дистрибьюторов на вашем складе</h4>
            <p class="text-muted font-14 m-b-20">
                Последние зарегистрированные дистрибьюторы дилера {{ Auth::user()->full_name }}
            </p>
            <div class="table-responsive">
                <table class="table table-hover m-0 table-actions-bar">

                    <thead>
                    <tr>
                        <th>Рег. номер</th>
                        <th>Ф.И.О. дистрибьютора</th>
                        <th>Регион дистрибьютора</th>
                        <th>Подписчиков</th>
                        <th>ЛО (за этот месяц)</th>
                    </tr>
                    </thead>
                    <tbody>
                    @foreach($regs_users as $user)
                        <tr>
                            <td>
                                #{{ $user->id }}
                            </td>

                            <td>
                                <a href="{{ route('admin_user_page', ['id' => $user->id]) }}"><h5 class="m-b-0 m-t-0 font-600">{{ $user->full_name }}</h5></a>
                            </td>

                            <td>
                                <i class="mdi mdi-map-marker text-primary"></i> {{ $user->region->name }}
                            </td>

                            <td class=" @if($user->has_children) text-success  @else text-warning @endif">
                                <i class="mdi text-success "></i> {{ \App\User::where('parent_id', $user->id)->count() }}
                            </td>

                            <td>
                                <i class="mdi mdi-currency-s text-warning"></i> {{ $user->point_by_date_number(YearMonth::now()) }}
                            </td>

                        </tr>
                    @endforeach
                    </tbody>
                </table>
            </div>
        </div>
    </div>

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
    <script src="{{ asset('plugins/waypoints/jquery.waypoints.min.js') }}"></script>
    <script src="{{ asset('plugins/counterup/jquery.counterup.min.js') }}"></script>
    <script type="text/javascript" src="{{ asset('plugins/d3/d3.min.js') }}"></script>
    <script type="text/javascript" src="{{ asset('plugins/c3/c3.min.js') }}"></script>
    <script src="{{ asset('plugins/echart/echarts-all.js') }}"></script>
    <script src="{{ asset('assets/pages/jquery.dashboard.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.core.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.app.js') }}"></script>
    <script type="text/javascript" src="https://www.google.com/jsapi"></script>

    <script>
        let GoogleChartsVariable;
        $(document).ready(function () {
            $.ajax({
                method: "GET",
                url: "{{ route('dealer_api_count_transactions') }}",
                data: {command: '', _token: '{{csrf_token()}}'},
                success: function (result) {
                    const data = JSON.parse(result);

                    if(data.state === 'success')
                        draw_line_chart_transactions(data);
                }
            });

            $.ajax({
                method: "GET",
                url: "{{ route('dealer_api_money_transactions') }}",
                data: {command: '', _token: '{{csrf_token()}}'},
                success: function (result) {
                    const data = JSON.parse(result);

                    if(data.state === 'success')
                        draw_line_chart_transactions_money(data);
                }
            })
        });

        function draw_line_chart_transactions(data) {
            //creating column chart
            var column_data = [
                ['Год-месяц', 'Продано товаров дистрибьюторам', 'Получено товаров с основного склада'],
            ];
            for(let res in data.data)
            {
                let row = [
                    data.data[res]['year_month'],
                    parseInt(data.data[res]['count_distributors']),
                    parseInt(data.data[res]['count_main_warehouses']),
                ];
                column_data.push(row);
            }

            GoogleChartsVariable.createLineChart($('#transactions-line-chart')[0], column_data, '', ['#2196f3', '#ff5722']);
        }

        function draw_line_chart_transactions_money(data) {
            //creating column chart
            var column_data = [
                ['Год-месяц', 'Продано на сумму дистр.', 'Получено товаров из основного склада на сумму'],
            ];
            for(let res in data.data)
            {
                let row = [
                    data.data[res]['year_month'],
                    parseInt(data.data[res]['money_distributors']),
                    parseInt(data.data[res]['money_main_warehouses']),
                ];
                column_data.push(row);
            }

            GoogleChartsVariable.createLineChart($('#transaction-money-line-chart')[0], column_data, '', ['#9c27b0', '#673ab7']);
        }


        !function($) {
            "use strict";

            var GoogleChart = function() {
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
                //creates Column graph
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
                //creates bar graph
                GoogleChart.prototype.createBarChart = function(selector, data, colors) {
                    var options = {
                        fontName: 'Open Sans',
                        height: 400,
                        fontSize: 14,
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
                    var bar_chart = new google.visualization.BarChart(selector);
                    bar_chart.draw(google_chart_data, options);
                    return bar_chart;
                },
                //creates Column Stacked
                GoogleChart.prototype.createColumnStackChart = function(selector, data, axislabel, colors) {
                    var options = {
                        fontName: 'Open Sans',
                        height: 400,
                        fontSize: 13,
                        chartArea: {
                            left: '5%',
                            width: '90%',
                            height: 350
                        },
                        isStacked: true,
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
                    var stackedcolumn_chart = new google.visualization.ColumnChart(selector);
                    stackedcolumn_chart.draw(google_chart_data, options);
                    return stackedcolumn_chart;
                },
                //creates Bar Stacked
                GoogleChart.prototype.createBarStackChart = function(selector, data, colors) {
                    var options = {
                        fontName: 'Open Sans',
                        height: 400,
                        fontSize: 13,
                        chartArea: {
                            left: '5%',
                            width: '90%',
                            height: 350
                        },
                        isStacked: true,
                        tooltip: {
                            textStyle: {
                                fontName: 'Open Sans',
                                fontSize: 14
                            }
                        },
                        hAxis: {
                            gridlines: {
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
                    var stackedbar_chart = new google.visualization.BarChart(selector);
                    stackedbar_chart.draw(google_chart_data, options);
                    return stackedbar_chart;
                },
                //creates pie chart
                GoogleChart.prototype.createPieChart = function(selector, data, colors, is3D, issliced) {
                    var options = {
                        fontName: 'Open Sans',
                        fontSize: 13,
                        height: 300,
                        width: 500,
                        chartArea: {
                            left: 50,
                            width: '90%',
                            height: '90%'
                        },
                        colors: colors
                    };

                    if(is3D) {
                        options['is3D'] = true;
                    }

                    if(issliced) {
                        options['is3D'] = true;
                        options['pieSliceText'] = 'label';
                        options['slices'] = {
                            2: {offset: 0.15},
                            5: {offset: 0.1}
                        };
                    }

                    var google_chart_data = google.visualization.arrayToDataTable(data);
                    var pie_chart = new google.visualization.PieChart(selector);
                    pie_chart.draw(google_chart_data, options);
                    return pie_chart;
                },

                //creates donut chart
                GoogleChart.prototype.createDonutChart = function(selector, data, colors) {
                    var options = {
                        fontName: 'Open Sans',
                        fontSize: 13,
                        height: 300,
                        pieHole: 0.55,
                        width: 500,
                        chartArea: {
                            left: 50,
                            width: '90%',
                            height: '90%'
                        },
                        colors: colors
                    };

                    var google_chart_data = google.visualization.arrayToDataTable(data);
                    var pie_chart = new google.visualization.PieChart(selector);
                    pie_chart.draw(google_chart_data, options);
                    return pie_chart;
                },
                //init
                GoogleChart.prototype.init = function () {
                    GoogleChartsVariable = this;
                },
                //init GoogleChart
                $.GoogleChart = new GoogleChart, $.GoogleChart.Constructor = GoogleChart
        }(window.jQuery),
        function($) {
                "use strict";
                //loading visualization lib - don't forget to include this
                google.load("visualization", "1", {packages:["corechart"]});
                //after finished load, calling init method
                google.setOnLoadCallback(function() {$.GoogleChart.init();});
            }(window.jQuery);
    </script>

@endsection