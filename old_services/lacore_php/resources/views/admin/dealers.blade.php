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
                <h4 class="m-t-0 header-title card-box-title mb-3">Все дилеры работующие в системе LaCore</h4>
                <p class="text-muted font-13 m-b-30">
                    Список всех дилеров системы LaCore, а так же где они работают(ЯТТ). Хотите добавить нового дилера? Перейдите на страницу <a href="{{ route('admin_warehouses_add_form_page') }}">создания пользователя</a>,
                </p>
                <div class="panel-body">
                    <table class="table table-bordered" id="dealers-table">
                        <thead>
                        <tr>
                            <th></th>
                            <th>ID</th>
                            <th>Имя дилера</th>
                            <th>Телефон</th>
                            <th>Активен</th>
                            <th>Зарегистрирован</th>
                            <th>Действие</th>
                        </tr>
                        </thead>
                    </table>
                </div>
            </div>
        </div>
    </div> <!-- end row -->

    <div class="row">
        <div class="col-12">
            <div class="card-box table-responsive">
                <h4 class="m-t-0 header-title card-box-title mb-3">Дилеры не привязанные к складу</h4>
                <p class="text-muted font-13 m-b-30">
                    Список всех Дилеров, которые не привязаны к конкретному Складу(ЯТТ). Если хотите привязать Дилера к Складу, нажмите кнопку "Изменить" и выберите нужный вам Склад
                </p>
                <div class="panel-body">
                    <table class="table">
                        <thead>
                        <tr>
                            <th>Имя дилера</th>
                            <th>Регион</th>
                            <th>Активен</th>
                            <th>Зарегистрирован</th>
                            <th>Редактирование</th>
                        </tr>
                        </thead>
                        <tbody>
                        @foreach ($dealers_without_warehouses as $dealer)
                            <tr>
                                <td>{{ $dealer->full_name }}</td>
                                <td>{{ $dealer->region->name }}</td>
                                <td>{{ $dealer->is_active ? "Да" : "Нет" }}</td>
                                <td>{{ $dealer->created_at }}</td>
                                <td><a href="{{route('admin_warehouses_edit_form_page', ['id' => $dealer->id])}}" class="btn btn-sm btn-primary"><i class="fa fa-edit"></i>Изменить</a></td>
                            </tr>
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

    <script id="details-dealers" type="text/x-handlebars-template">
        @verbatim
        <table class="table details-table" id="purchases-{{id}}">
            <thead>
            <tr>
                <th>Название Склада(ЯТТ)</th>
                <th>Регион склада</th>
            </tr>
            </thead>
        </table>
        @endverbatim
    </script>

    <script>
        $(document).ready(function () {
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
                ajax: '{{ route('admin_api_dealers') }}',
                columns: [
                    {
                        "className":      'details-control',
                        "orderable":      false,
                        "searchable":     false,
                        "data":           null,
                        "defaultContent": ''
                    },
                    { data: 'id', name: 'users.id' },
                    { data: 'full_name', name: 'users.full_name' },
                    { data: 'phone', name: 'users.phone' },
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
                        {data: 'name', name: 'warehouses.name'},
                        {data: 'regions_id', name: 'warehouses.regions_id'}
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