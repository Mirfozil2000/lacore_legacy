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
                <h4 class="m-t-0 header-title card-box-title mb-2">Отчет по бонусам дистрибьюторов всех ЯТТ системы LaCore</h4>
                <p class="font-14 m-b-30 text-primary-purple">
                    Выберите нужный вам год-месяц для создания отчета
                </p>
                <div class="panel-body d-flex">
                    <div class="col-4">
                        <select class="form-control" name="year_month" id="year_month_data">
                            @foreach(YearMonth::dates_range(1200, 1, 0) as $year_month)
                            <option value="{{ $year_month }}">{{ mb_substr($year_month, 0, 4).'-'.mb_substr($year_month, 4) }}</option>
                            @endforeach
                        </select>
                    </div>
                    <div class="col-4 d-flex" >
                        <button class="btn btn-danger" style="cursor: pointer" id="show_warehouses_list">Выбрать</button>
                    </div>
                </div>

                <div class="mt-5" id="bonus_by_warehouse_body" style="display: none">
                    <h5>Бонусы по ЯТТ (только те ЯТТ, которые пробили баллы дистрибьюторам)</h5>
                    <div id="bonus_by_warehouse_container" class="d-flex flex-wrap justify-content-between">

                    </div>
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
        $("#show_warehouses_list").click(function ()
        {
            let year_month = $("#year_month_data").val();
            $.ajax({
                method: 'POST',
                url   : '{{ route('admin_reports_warehouses_list') }}',
                data  : {
                    year_month : year_month,
                    _token     : '{{ csrf_token() }}',
                },
                success: function (data) {
                    $('#bonus_by_warehouse_body').show();
                    let container = $('#bonus_by_warehouse_container'); container.html('');
                    let result = JSON.parse(data);

                    let html = '';
                    for (i in result.warehouses)
                    {
                        html += `<div class='col-lg-4'>
                            <div class="d-flex excel-badge justify-content-between">
                                <div class="excel-badge__warehouse-title">${result.warehouses[i]['name']}</div>
                                <a class="excel-badge__download-button" target="_blank" href="${result.warehouses[i]['url']}">Скачать</a>
                            </div></div>
                        `;
                    }
                    container.html(html);
                    $(".excel-badge__download-button").click(function () {
                       $(this).css('background', '#849485');
                    });
                }
            });
        });
    </script>
@endsection
