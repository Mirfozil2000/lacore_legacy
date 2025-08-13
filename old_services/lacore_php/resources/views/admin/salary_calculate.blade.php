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
    <style>
        tr.shown td.details-control
        {
            background: url({{ asset('assets/images/details_close.png') }}) no-repeat center center;
            cursor:pointer;
        }

        tr td.details-control
        {
            background: url({{ asset('assets/images/details_open.png') }}) no-repeat center center;
            cursor: pointer;
        }

        .details-table
        {
            background: #f8f8f8 !important;
        }

        .users_status_name
        {
            color:red;
            font-weight: bold;
        }
    </style>
@endsection


@section('content_include')
    <div class="row">
        <div class="col-12">
            <div class="card-box table-responsive">
                <h4 class="m-t-0 header-title"><b>Зарплаты Дистрибьюторам</b></h4>
                <p class="text-muted font-13 m-b-30">
                    Выберите нужный вам год-месяц для расчета
                </p>
                <div class="panel-body d-flex">
                    <div class="col-4">
                        <select class="form-control" id="year_month_data">
                            <option value="{{ YearMonth::previous() }}">{{ mb_substr(YearMonth::previous(), 0, 4).'-'.mb_substr(YearMonth::previous(), 4) }}</option>
                        </select>
                    </div>
                    <div class="col-4 d-flex">
                        <button class="btn btn-danger" style="cursor: pointer" id="calculate_salary">Рассчитать</button>

                        <div id="new_salary_money_block" style="margin-left: 15px; font-size: 1.2em; color:black; line-height: 36px">
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div> <!-- end row -->

    <div class="row">
        <div class="col-12">
            <div class="card-box table-responsive" id="basic-show">

                <h4 class="m-t-0 header-title"><b>Статусы выплат в сеть</b></h4>
                <p class="text-muted font-14 m-b-20">
                    За какие месяца были сделаны выплаты
                </p>
                <div class="table-responsive">
                    <table class="table table-hover m-0  table-actions-bar table table-striped table-bordered">
                        <thead>
                        <tr>
                            <th>Дата</th>
                            <th>Баллов за месяц</th>
                            <th>Получили зарплату</th>
                            <th>Всего активных</th>
                            <th>Выплаты в месяце</th>
                            <th>Была ли выплата</th>
                        </tr>
                        </thead>
                        <tbody>
                            @foreach($data as $slice)
                                @if($slice['calculate'] != null && $slice['calculate'] == true)
                                <tr>
                                <td>{{ $slice['data'] }}</td>
                                <td>{{ number_format($slice['personal_points'], 0) }} баллов(ЛО)</td>
                                    <td>{{ number_format($slice['got_salary'], 0) }} дистрибьюторов</td>
                                    <td>{{ number_format($slice['count_points'], 0) }} дистрибьюторов</td>
                                <td>{{ number_format($slice['salary'], 0) }} сум</td>
                                <td>
                                    <span style="color: @if($slice['calculate'] == true) green @else red @endif">
                                         @if($slice['calculate'] == true) ДА @else НЕТ @endif
                                    </span>
                                </td>
                                </tr>
                                @else
                                    <tr>
                                        <td>{{ $slice['data'] }}</td>
                                        <td>Неизвестно</td>
                                        <td>Неизвестно</td>
                                        <td>Неизвестно</td>
                                        <td>Неизвестно</td>
                                        <td><span style="color: red ">Нет</span>
                                        </td>
                                    </tr>
                                @endif
                            @endforeach
                        </tbody>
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


    <script>
        $(document).ready(function () {
            $("#calculate_salary").click(function ()
            {
                let year_month = parseInt($("#year_month_data").val());
                let button = $(this);
                console.log(year_month);
                $.ajax({
                    url: "{{ route('admin_api_calculate_salary_post') }}/"+year_month,
                    method: "GET",
                    timeout: 200000,
                    success: function (data) {
                        let result = JSON.parse(data);
                        if(result.state === 'success')
                        {
                            jQuery("#new_salary_money_block").html("Всего выплачено: <span style='font-weight: bold'>"+result.salary+" сум</span>");
                        }
                        button.remove();
                    },
                });
                $(this).off('click');
                $(this).html("Идет расчет зарплат... Подождите");
            });
        });
    </script>



@endsection