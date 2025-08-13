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
                <h4 class="m-t-0 header-title card-box-title mb-3">Детализация данных по выплатам дистрибьюторам бонусов</h4>
                <p class="text-muted font-13 m-b-30">
                    Выберите нужный вам год-месяц и нажмите кнопку "Показать" для детализации данных
                </p>
                <div class="panel-body d-flex">
                    <div class="col-4">
                        <select class="form-control" id="title_data">
                            @foreach(YearMonth::dates_range(1000, 0) as $year_month)
                                @if($min_year_month+1 > $year_month)
                                    @break
                                @endif
                                <option value="{{ $year_month }}">{{ mb_substr($year_month, 0, 4).'-'.mb_substr($year_month, 4) }}</option>
                            @endforeach
                        </select>
                    </div>
                    <div class="col-4">
                        <button class="btn btn-danger" style="cursor: pointer" id="show_result">Показать</button>
                    </div>
                </div>
            </div>
        </div>
    </div> <!-- end row -->

    <div class="row">
        <div class="col-12">
            <div class="card-box table-responsive" id="basic-show">
                <h4 class="m-t-0 header-title"><b>Выплаты бонусов дистрибьюторам</b></h4>
                <p class="text-muted font-13 m-b-30">
                    Ниже в таблице можно увидеть список всех выплат в сеть LaCore
                </p>
                <div class="panel-body">
                    <table class="table table-bordered" id="salary-table">
                        <thead>
                        <tr>
                            <th>Дистрибьютор</th>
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

            <div class="card-box table-responsive" id="by-date-data" style="display: none">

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
            $('#show_result').click(function () {
                let res = $('#title_data').val();
                $("#by-date-data").show();
                $('#by-date-data').html('');
                $("#basic-show").hide();
                $('#by-date-data').html(`
                <h4 class="m-t-0 header-title"><b>Директора системы</b></h4>
                <p class="text-muted font-13 m-b-30">
                    Зарплаты директоров
                </p>
                <div class="panel-body">
                    <table class="table table-bordered" id="salary-table-director">
                        <thead>
                        <tr>
                            <th>Дистрибьютор</th>
                            <th>ЛО</th>
                            <th>СО</th>
                            <th>РО</th>
                            <th>Звание</th>
                            <th>Бонус</th>
                            <th>Деньги</th>
                            <th>Дата</th>
                            <th></th>
                        </tr>
                        </thead>
                    </table>
                </div>

                <br><br>

                <h4 class="m-t-0 header-title"><b>Топ Менеджеры</b></h4>
                <p class="text-muted font-13 m-b-30">
                    Зарплаты топ менеджеров
                </p>
                <div class="panel-body">
                    <table class="table table-bordered" id="salary-table-top-manager">
                        <thead>
                        <tr>
                            <th>Дистрибьютор</th>
                            <th>ЛО</th>
                            <th>СО</th>
                            <th>РО</th>
                            <th>Звание</th>
                            <th>Бонус</th>
                            <th>Деньги</th>
                            <th>Дата</th>
                            <th></th>
                        </tr>
                        </thead>
                    </table>
                </div>

                <br><br>

                <h4 class="m-t-0 header-title"><b>Консультанты</b></h4>
                <p class="text-muted font-13 m-b-30">
                    Зарплаты консультантов
                </p>
                <div class="panel-body">
                    <table class="table table-bordered" id="salary-table-consultant">
                        <thead>
                        <tr>
                            <th>Дистрибьютор</th>
                            <th>ЛО</th>
                            <th>СО</th>
                            <th>РО</th>
                            <th>Звание</th>
                            <th>Бонус</th>
                            <th>Деньги</th>
                            <th>Дата</th>
                            <th></th>
                        </tr>
                        </thead>
                    </table>
                </div>`);
                show_data(res)
            });
        });

        function show_data(year_month) {
            $('#distributors-by-titles').css('display', 'block');

            let table = $('#salary-table-director').DataTable({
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
                ajax: '{{ route('admin_api_salary_all') }}/d/'+year_month,
                columns: [
                    { data: 'full_name', name: 'users.full_name' },
                    { data: 'personal_points', name: 'users_states_histories.personal_points', searchable:  false },
                    { data: 'structure_points', name: 'users_states_histories.structure_points', searchable:  false },
                    { data: 'group_points', name: 'users_states_histories.group_points', searchable:  false },
                    { data: 'name', name: 'users_titles.name', className: 'users_status_name', },
                    { data: 'bonus_sum', name: 'bonus_sum', orderable: false, searchable:  false},
                    { data: 'money_sum', name: 'money_sum', orderable: false, searchable:  false},
                    { data: 'created_at', name: 'users_states_histories.created_at', },
                    { data: 'action', name: 'action', orderable: false, searchable: false },
                ],
                order: [[1, 'asc']],
            });


            $('#salary-table-top-manager').DataTable({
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
                ajax: '{{ route('admin_api_salary_all') }}/tm/'+year_month,
                columns: [
                    { data: 'full_name', name: 'users.full_name' },
                    { data: 'personal_points', name: 'users_states_histories.personal_points', searchable:  false },
                    { data: 'structure_points', name: 'users_states_histories.structure_points', searchable:  false },
                    { data: 'group_points', name: 'users_states_histories.group_points', searchable:  false },
                    { data: 'name', name: 'users_titles.name', className: 'users_status_name', },
                    { data: 'bonus_sum', name: 'bonus_sum', orderable: false, searchable:  false},
                    { data: 'money_sum', name: 'money_sum', orderable: false, searchable:  false},
                    { data: 'created_at', name: 'users_states_histories.created_at', },
                    { data: 'action', name: 'action', orderable: false, searchable: false },
                ],
                order: [[1, 'asc']],
            });


            $('#salary-table-consultant').DataTable({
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
                ajax: '{{ route('admin_api_salary_all') }}/k/'+year_month,
                columns: [
                    { data: 'full_name', name: 'users.full_name' },
                    { data: 'personal_points', name: 'users_states_histories.personal_points', searchable:  false },
                    { data: 'structure_points', name: 'users_states_histories.structure_points', searchable:  false },
                    { data: 'group_points', name: 'users_states_histories.group_points', searchable:  false },
                    { data: 'name', name: 'users_titles.name', className: 'users_status_name', },
                    { data: 'bonus_sum', name: 'bonus_sum', orderable: false, searchable:  false},
                    { data: 'money_sum', name: 'money_sum', orderable: false, searchable:  false},
                    { data: 'created_at', name: 'users_states_histories.created_at', },
                    { data: 'action', name: 'action', orderable: false, searchable: false },
                ],
                order: [[1, 'asc']],
            });
        }
    </script>



@endsection