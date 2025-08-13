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
        <div class="card-box widget-box-two widget-two-custom dealer-box-information text-white">
            <div class="wigdet-two-content">
                <p class="m-0 text-uppercase font-bold font-secondary text-overflow" title="Statistics">Продаж на сумму(дистр)</p>
                <h2 class="font-600 custom-font-size text-white"><span data-plugin="counterup">{{ number_format($profit_orders, 0) }}</span> сум</h2>
                <p class="m-0">{{ date('M') }} {{ date('Y') }}</p>
            </div>
        </div>
    </div><!-- end col -->

    <div class="col-lg-3 col-md-6">
        <div class="card-box widget-box-two widget-two-custom dealer-box-information text-white">
            <div class="wigdet-two-content">
                <p class="m-0 text-uppercase font-bold font-secondary text-overflow" title="Statistics">Новых дистрибьюторов</p>
                <h2 class="font-600  custom-font-size  text-white"><span><i class="mdi mdi-arrow-up"></i></span> <span data-plugin="counterup">{{ $distributors_count }}</span></h2>
                <p class="m-0">{{ date('M') }} {{ date('Y') }}</p>
            </div>
        </div>
    </div><!-- end col -->

    <div class="col-lg-3 col-md-6">
        <div class="card-box widget-box-two widget-two-custom dealer-box-information text-white">
            <div class="wigdet-two-content">
                <p class="m-0 text-uppercase font-bold font-secondary text-overflow" title="Statistics">Количество транзакций</p>
                <h2 class="font-600  custom-font-size  text-white"><span><i class="mdi mdi-arrow-up"></i></span> <span data-plugin="counterup">{{ $transactions }}</span></h2>
                <p class="m-0">{{ date('M') }} {{ date('Y') }}</p>
            </div>
        </div>
    </div><!-- end col -->

    <div class="col-lg-3 col-md-6">
        <div class="card-box widget-box-two widget-two-custom dealer-box-information text-white">
            <div class="wigdet-two-content">
                <p class="m-0 text-uppercase font-bold font-secondary text-overflow" title="Statistics">Разница в прибыли</p>
                <h2 class="font-600  custom-font-size  text-white" id="difference_amount">Загрузка...</h2>
                <p class="m-0">{{ date('M', strtotime("-1 month")).'-'.date('M') }} {{ date('Y') }}</p>
            </div>
        </div>
    </div><!-- end col -->
</div>
<!-- end row -->


<div class="row">
    <div class="col-lg-12">
        <div class="card-box">
            <h4 class="header-title m-t-0 card-box-title">Продажи товаров дистрибьюторам по региону ЯТТ(СЦ)</h4>

            <div class="text-center">
                <div class="row">
                    <div class="col-4">
                        <div class="m-t-20 m-b-20">
                            <p class="text-uppercase font-13 font-600">Товаров продано Дистрибьюторам</p>
                            <h3 class="m-b-0 text-primary-purple" title="количество товаров проданных дистрибьюторам"> {{ $items_sold_distributors }}</h3>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="m-t-20 m-b-20">
                            <p class="text-uppercase font-13 font-600">Товаров перечислено Дилерам</p>
                            <h3 class="m-b-0 text-primary-purple" title="Количество товаров проданных дилерам (кроме первого этажа)"> {{ $items_sold_dealers }}</h3>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="m-t-20 m-b-20">
                            <p class="text-uppercase font-13 font-600">Товаров перечислено в деньгах Дилерам</p>
                            <h3 class="m-b-0 text-primary-purple" title="Товары, которые перечислил основной склад дилерам (кроме первого этажа)"> {{ number_format($price_dealer, 0) }} сум</h3>
                        </div>
                    </div>
                </div>
            </div>

            <div class="chart m-t-30" id="column-chart"></div>
        </div>
    </div>

    <div class="col-lg-8">
        <div class="card-box">
            <h4 class="header-title m-t-0 card-box-title">Графики продаж дилерам и выплаты денег в сеть</h4>

            <div class="text-center">
                <div class="row">
                    <div class="col-4">
                        <div class="m-t-20 m-b-20">
                            <p class="text-uppercase font-13 font-600">Количество директоров</p>
                            <h3 class="m-b-0 text-primary-purple" title="количество товаров проданных дистрибьюторам" id="directors"> Загрузка...</h3>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="m-t-20 m-b-20">
                            <p class="text-uppercase font-13 font-600">Количество ТМ</p>
                            <h3 class="m-b-0 text-primary-purple" title="Количество товаров проданных дилерам (кроме первого этажа)" id="top_managers"> Загрузка...</h3>
                        </div>
                    </div>
                    <div class="col-4">
                        <div class="m-t-20 m-b-20">
                            <p class="text-uppercase font-13 font-600">Количество Консультантов (1-5)</p>
                            <h3 class="m-b-0 text-primary-purple" title="Товары, которые перечислил основной склад дилерам (кроме первого этажа)" id="distributors"> Загрузка...</h3>
                        </div>
                    </div>
                </div>
            </div>

            <div class="chart m-t-30" id="line-chart"></div>
        </div>
    </div>

    <div class="col-lg-4">
        <div class="card-box">
            <h4 class="header-title m-t-0 m-b-30 card-box-title ">Статистика по лидерам за текущий месяц</h4>
            <div class="d-flex flex-column">
                @foreach($leaders as $leader)
                <div class="d-flex justify-content-between mb-2">
                    <span><b>{{$leader['name']}}</b></span><span>{{ $leader['count'] }}</span>
                </div>
                @endforeach
                <div class="d-flex justify-content-between mb-2 mt-4">
                    <span class="text-primary font-18 font-600">{{ number_format($money_leaders, 0) }} сум лидерам</span>
                </div>
                <div class="d-flex justify-content-between">
                    <span class="text-success font-18 font-600">{{ number_format($money, 0) }} сум всем</span>
                </div>
                    <div class="d-flex justify-content-between">
                        <span class="text-primary-purple font-18 font-600">На квалификации: {{ \App\User::where('qualification', true)->count() }}</span>
                    </div>
            </div>
        </div>
    </div>
</div>

<div class="row">
    <div class="col-lg-8">
        <div class="card-box">
            <h4 class="m-t-0 header-title card-box-title mb-3">Последние зарегистрированные дистрибьюторы в системе</h4>
            <p class="text-muted font-14 m-b-20">
                Последние зарегистрированные дистрибьюторы в системе LaCore, количество их подписчиков (сколько привели в сеть) и текущий объем покупок
            </p>
            <div class="table-responsive">
                <table class="table table-hover m-0 table-actions-bar">

                    <thead>
                    <tr>
                        <th>Имя</th>
                        <th>Регион</th>
                        <th>Подписч.</th>
                        <th>ЛО</th>
                        <th>Просм.</th>
                    </tr>
                    </thead>
                    <tbody>
                    @foreach(\App\User::orderByDesc('created_at')->where('created_at', '!=', null)->where('roles_id', 2)->limit(10)->get() as $user)
                    <tr>
                        <td>
                            <h5 class="m-b-0 m-t-0 font-600">{{ $user->full_name }}</h5>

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

                        <td>
                            <a href="{{ route('admin_user_page', ['id' => $user->id]) }}" class="table-action-btn"><i class="mdi mdi-pencil"></i></a>
                        </td>
                    </tr>
                    @endforeach
                    </tbody>
                </table>
            </div>
        </div>
    </div>


    <div class="col-lg-4">
        <div class="card-box">
            <h4 class="header-title m-t-0 m-b-30">Сделано транзакций</h4>

            <div class="widget-chart text-center">

                <div id="pie-chart" style="height: 270px;"></div>

                <div class="row text-center m-t-30">
                    <div class="col-6">
                        <h3 data-plugin="counterup">{{ $main_warehouses }}</h3>
                        <p class="text-muted m-b-5">С основного склада</p>
                    </div>
                    <div class="col-6">
                        <h3 data-plugin="counterup">{{ $dealer_warehosues }}</h3>
                        <p class="text-muted m-b-5">С ЯТТ</p>
                    </div>
                </div>
            </div>
        </div>

    </div>
</div>
<!--- end row -->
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
            /*
                Company Difference amount
             */
            $.ajax({
                method: "GET",
                url: "{{ route('ajax_company_difference_amount') }}",
                data: { command: '', _token: '{{ csrf_token() }}' },
                success: function (result) {
                    const data = JSON.parse(result);
                    const block = $('#difference_amount');
                    if(data.difference >= 0)
                    {
                        block.addClass('text-success');
                        block.html(`<span><i class="mdi mdi-arrow-up"></i></span><span data-plugin="counterup">${data.difference}</span>%`);
                    }
                    else
                    {
                        let price = Math.abs(data.difference);
                        block.addClass('text-danger');
                        block.html(`<span><i class="mdi mdi-arrow-down"></i></span><span data-plugin="counterup">${price}</span>%`);
                    }
                }
            });
            ///////////////////////////////////////////////////////////


            $.ajax({
                method: "GET",
                url: "{{ route('admin_api_bar_warehouses') }}",
                data: {command: '', _token: '{{csrf_token()}}'},
                success: function (result) {
                    const data = JSON.parse(result);

                    if(data.state === 'success')
                        draw_bar_chart(data);
                }
            });

            $.ajax({
                method: "GET",
                url: "{{ route('admin_api_line_states_histories') }}",
                data: {command: '', _token: '{{csrf_token()}}'},
                success: function (result) {
                    const data = JSON.parse(result);

                    if(data.state === 'success')
                        draw_line_chart_histories(data);

                    $('#directors').html(data.directors);
                    $('#top_managers').html(data.top_manager);
                    $('#distributors').html(data.consult);
                }
            })
        });

        function draw_line_chart_histories(data) {
            //line-chart
            let column_data = [
                ['Год-месяц', 'Выплаты в сеть', 'Дистрибьюторы купили на сумму']
            ];
            for(let res in data.data)
            {

                let row = [
                    data.data[res]['year_month'],
                    data.data[res]['bonus'],
                    parseInt(data.data[res]['distributors'])
                ];
                column_data.push(row);
            }

            var common_data = [
                ['Year', 'Sales', 'Expenses'],
                ['2010',  850,      120],
                ['2011',  745,      200],
                ['2012',  852,      180],
                ['2013',  1000,      400],
                ['2014',  1170,      460],
                ['2015',  660,       1120],
                ['2016',  1030,      540]
            ];
            GoogleChartsVariable.createAreaChart($('#line-chart')[0], column_data, '', ['#9c27b0', '#673ab7']);

        }

        function draw_bar_chart(data) {
            //creating column chart
            var column_data = [
                ['Регион', data.now, data.previous],
            ];
            for(let res in data.data)
            {
                let row = [
                    data.data[res][0]['region'],
                    parseInt(data.data[res][0]['count']),
                    parseInt(data.data[res][1]['count'])
                ];
                column_data.push(row);
            }

            GoogleChartsVariable.createColumnChart($('#column-chart')[0], column_data, '', ['#2196f3', '#ff5722']);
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


        !function($) {
            "use strict";

            var ChartC3 = function() {};

            ChartC3.prototype.init = function () {
                //Pie Chart
                c3.generate({
                    bindto: '#pie-chart',
                    data: {
                        columns: [
                            ['Со склада', {{ $main_warehouses }}],
                            ['С ЯТТ', {{ $dealer_warehosues }}]
                        ],
                        type : 'pie'
                    },
                    color: {
                        pattern: ['#9c27b0', '#673ab7' ]
                    },
                    pie: {
                        label: {
                            show: false
                        }
                    }
                });

            },
                $.ChartC3 = new ChartC3, $.ChartC3.Constructor = ChartC3

        }(window.jQuery),

            function($) {
                "use strict";
                $.ChartC3.init()
            }(window.jQuery);
    </script>

@endsection