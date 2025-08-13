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
        <div class="col-12">
            <div class="card-box table-responsive">
                <h4 class="m-t-0 header-title card-box-title mb-2">Отчет по бонусам дистрибьюторов вашего склада</h4>
                <p class="font-14 m-b-30 text-primary-purple">
                    Выберите нужный вам год-месяц для создания отчета
                </p>
                <form action="{{ route('dealer_report_salary_excel') }}" method="post">
                    {{ csrf_field() }}
                <div class="panel-body d-flex">
                    <div class="col-4">
                        <select class="form-control" name="year_month" id="year_month_data">
                            @foreach(YearMonth::dates_range(1200, 1, 0) as $year_month)
                            <option value="{{ $year_month }}">{{ mb_substr($year_month, 0, 4).'-'.mb_substr($year_month, 4) }}</option>
                            @endforeach
                        </select>
                    </div>
                    <div class="col-4 d-flex">
                        <button class="btn btn-danger" style="cursor: pointer" id="calculate_salary">Получить</button>
                    </div>
                </div>
                </form>
            </div>
        </div>
    </div> <!-- end row -->


    <div class="row">
        <div class="col-12">
            <div class="card-box table-responsive">
                <h4 class="m-t-0 header-title card-box-title mb-2">Отчет по количеству проданных товаров складом</h4>
                <p class="font-14 m-b-30 text-primary-purple">
                    Выберите нужный вам год-месяц для создания отчета
                </p>
                <form action="{{ route('dealer_report_items_excel') }}" method="post">
                    {{ csrf_field() }}
                    <div class="panel-body d-flex">
                        <div class="col-4">
                            <select class="form-control" name="year_month" id="year_month_data">
                                @foreach(YearMonth::dates_range(24, 1, 0) as $year_month)
                                    <option value="{{ $year_month }}">{{ mb_substr($year_month, 0, 4).'-'.mb_substr($year_month, 4) }}</option>
                                @endforeach
                            </select>
                        </div>
                        <div class="col-4 d-flex">
                            <button class="btn btn-danger" style="cursor: pointer" id="calculate_salary">Получить</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div> <!-- en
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
@endsection