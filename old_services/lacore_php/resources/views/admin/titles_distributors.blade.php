@extends('layouts.app')

@section('css_include')
    <link href="{{ asset('plugins/datatables/dataTables.bootstrap4.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/datatables/buttons.bootstrap4.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/datatables/responsive.bootstrap4.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/bootstrap-tagsinput/css/bootstrap-tagsinput.css') }}" rel="stylesheet" />
    <link href="{{ asset('plugins/bootstrap-select/css/bootstrap-select.min.css') }}" rel="stylesheet" />
    <link href="{{ asset('plugins/select2/css/select2.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/bootstrap-touchspin/css/jquery.bootstrap-touchspin.min.css') }}" rel="stylesheet" />
    <link rel="stylesheet" href="{{ asset('plugins/switchery/switchery.min.css') }}">
    <link rel="shortcut icon" href="{{ asset('assets/images/favicon.ico') }}">

    <link href="{{ asset('plugins/timepicker/bootstrap-timepicker.min.css') }}" rel="stylesheet">
    <link href="{{ asset('plugins/bootstrap-colorpicker/css/bootstrap-colorpicker.min.css') }}" rel="stylesheet">
    <link href="{{ asset('plugins/bootstrap-datepicker/css/bootstrap-datepicker.min.css') }}" rel="stylesheet">
    <link href="{{ asset('plugins/clockpicker/css/bootstrap-clockpicker.min.css') }}" rel="stylesheet">
    <link href="{{ asset('plugins/bootstrap-daterangepicker/daterangepicker.css') }}" rel="stylesheet">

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
                <h4 class="m-t-0 header-title"><b>Дистрибьюторы по званиям</b></h4>
                <p class="text-muted font-13 m-b-30">
                Выберите нужное звание из списка и нажмите кнопку найти
                </p>
                <div class="panel-body d-flex">
                    <div class="col-8" style="">
                        <div class="d-flex ">
                            <select class="form-control" id="title_data">
                                @foreach($titles as $title)
                                    <option value="{{ $title->id }}">{{ $title->name }}</option>
                                @endforeach
                            </select>

                            <select class="form-control" id="year_month">
                                @foreach(YearMonth::dates_range(1000, 1, 0) as $year_month)
                                    <option value="{{ $year_month }}">{{ mb_substr($year_month, 0, 4).'-'.mb_substr($year_month, 4) }}</option>
                                @endforeach
                            </select>
                        </div>

                    </div>
                    <div class="col-4" style="line-height: 34px;">
                        <button class="btn btn-danger" style="cursor: pointer" id="show_result">Найти</button>
                    </div>
                </div>
            </div>
        </div>
    </div> <!-- end row -->


    <div class="row" id="distributors-by-titles" style="display: none">
        <div class="col-12">
            <div class="card-box table-responsive">
                <h4 class="m-t-0 header-title"><b><span class="text-danger">Активные</span> Дистрибьюторы системы LaCore</b></h4>
                <p class="text-muted font-13 m-b-30">
                    Список всех дистрибьюторов системы LaCore, а так же где они работают(ЯТТ). Хотите добавить нового дистрибьютора? Перейдите на страницу <a href="{{ route('admin_warehouses_add_form_page') }}">добавления</a>,
                </p>
                <div class="panel-body" id="insert_place">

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

    <script src="{{ asset('plugins/switchery/switchery.min.js') }}"></script>
    <script src="{{ asset('plugins/bootstrap-tagsinput/js/bootstrap-tagsinput.min.js') }}"></script>
    <script src="{{ asset('plugins/select2/js/select2.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-select/js/bootstrap-select.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-filestyle/js/bootstrap-filestyle.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-touchspin/js/jquery.bootstrap-touchspin.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-maxlength/bootstrap-maxlength.min.js') }}" type="text/javascript"></script>
    <script type="text/javascript" src="{{ asset('assets/pages/jquery.form-advanced.init.js') }}"></script>


    <script id="details-dealers" type="text/x-handlebars-template">
        @verbatim
        <table class="table details-table" id="purchases-{{id}}">
            <thead>
            <tr>
                <th>Звание дистрибьютора</th>
                <th>Год-месяц</th>
            </tr>
            </thead>
        </table>
        @endverbatim
    </script>



    <script>
        $(document).ready(function () {
            $('#show_result').click(function () {
                let res = $('#title_data').val();
                let year_month = $('#year_month').val();
                $('#insert_place').html('');
                $('#insert_place').html(`
                <table class="table table-bordered" id="dealers-table">
                        <thead>
                        <tr>
                            <th></th>
                            <th>Имя дилера</th>
                            <th>ЛО</th>
                            <th>Звание</th>
                            <th>Активен</th>
                            <th>Зарегистрирован</th>
                            <th></th>
                        </tr>
                        </thead>
                    </table>`);
                show_data(res, year_month)
            });
        });

        function show_data(title_id, year_month) {
            $('#distributors-by-titles').css('display', 'block');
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
                ajax: '{{ route('admin_api_title_distributors') }}/'+title_id+'/'+year_month,
                columns: [
                    {
                        "className":      'details-control',
                        "orderable":      false,
                        "searchable":     false,
                        "data":           null,
                        "defaultContent": ''
                    },

                    { data: 'full_name', name: 'users.full_name' },
                    { data: 'points', name: 'points' , "orderable":      false,
                        "searchable":     false,},
                    { data: 'last_state', name: 'last_state', orderable: false, searchable: false, className: 'users_status_name', },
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
                        {data: 'users_titles_id', name: 'users_states_histories.users_titles_id'},
                        {data: 'year_month', name: 'users_states_histories.year_month'}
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
        }
    </script>

@endsection