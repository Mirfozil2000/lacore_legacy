@section('modal_block')
<div style="position: fixed; width: 100%; height: 100%; background: rgba(0,0,0,0.5);z-index: 99999; display: none;" id="custom-modal">
    <div style="width: 40%; margin:0 auto; margin-top:100px; background: white; padding:20px; box-sizing: border-box" class="d-flex flex-column">
        <h4 class="mb-4">Списание товара</h4>
        <div class="d-flex flex-column">
            <div class="d-flex flex-column mb-2" style="font-size: 1.2em;">
                <div class="d-flex justify-content-between" style="">
                    <span>Товар:</span>
                    <b><span id="items-delete-name">Название товара</span></b>
                </div>
                <div class="d-flex justify-content-between">
                    <span>На складе:</span>
                    <b><span id="items-delete-count">5235</span></b>
                </div>
            </div>
            <input class="form-control" placeholder="Введите количество" id="items-delete-value">
            <div class="mt-4 d-flex justify-content-between">
                <div class="btn btn-danger" id="confirm-custom-modal" data-warehouses-id="" data-items-id="" style="cursor: pointer;">Списать</div>
                <div class="btn btn-primary" id="close-custom-modal"  style="cursor: pointer;">Отмена</div>
            </div>
        </div>
    </div>
</div>
@endsection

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
                <h4 class="m-t-0 header-title"><b>Все товары @if($warehouses == null)основного склада@else<span class="text-danger">склада {{ $warehouses->name }}</span>@endif</b></h4>
                <p class="text-muted font-13 m-b-30">
                    Список всех товаров @if($warehouses == null)основного склада@elseсклада {{ $warehouses->name }}@endif. Хотите добавить новый товар? Перейдите на страницу <a href="{{ route('main_warehouses_added_items_page') }}">добавления</a>
                </p>
                <div class="panel-body" id="reaload-table-data">
                    <table class="table table-bordered" id="customers-table">
                        <thead>
                        <tr>
                            <th>Название товара</th>
                            <th>Код товара</th>
                            <th>Баллы(1шт)</th>
                            <th>Цена(1шт сум)</th>
                            <th>Количество</th>
                            <th></th>
                        </tr>
                        </thead>
                    </table>
                </div>
                <div style="padding: 0 15px;font-size: 1.1em;">
                    Товаров на сумму: <b>{{ number_format($items_money, 0) }}сум</b>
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
    <script>
        jQuery.fn.dataTable.Api.register( 'sum()', function ( ) {
            return this.flatten().reduce( function ( a, b ) {
                if ( typeof a === 'string' ) {
                    a = a.replace(/[^\d.-]/g, '') * 1;
                }
                if ( typeof b === 'string' ) {
                    b = b.replace(/[^\d.-]/g, '') * 1;
                }

                return a + b;
            }, 0 );
        } );

       let table_items = $('#customers-table').DataTable({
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
            processing: true,
            serverSide: true,
            ajax: '{{ route('api_main_warehouses_list_items', ['id' => ($warehouses != null) ? $warehouses->id : null]) }}',
            columns: [
                { data: 'name', name: 'name' },
                { data: 'code', name: 'code' },
                { data: 'points', name: 'points' },
                { data: 'price', name: 'price' },
                @if($warehouses == null)
                { data: 'quantity', name: 'main_warehouses_items.quantity' },
                @else
                { data: 'quantity', name: 'dealers_warehouses_items.quantity' },
                @endif
                { data: 'action', name: 'action', orderable: false, searchable: false },
            ],
        }).on( 'draw.dt', function () {
            $('.delete-items').click(function () {
                let parent = $(this).parent().parent();
                let items_name = ''; let items_count = 0;
                parent.children().each(function (elem, obj) {
                    if(elem === 0)
                        items_name = obj.innerHTML;
                    if(elem === 4)
                        items_count = obj.innerHTML;
                });
                $('#custom-modal').toggle();
                $("#items-delete-name").html(items_name);
                $("#items-delete-count").html(items_count);
                $("#confirm-custom-modal").attr('data-items-id', $(this).attr('data-items-id')).attr('data-warehouses-id', $(this).attr('data-mode'));
            });
        });

        $(document).ready(function () {
            $("#close-custom-modal").click(function () {
                $('#custom-modal').toggle();
            });

            $("#confirm-custom-modal").click(function () {
                let count_items = parseInt($("#items-delete-value").val());
                let items_id    = parseInt($(this).attr('data-items-id'));
                let warehouses_id = parseInt($(this).attr('data-warehouses-id'));

                if(!isNaN(count_items) && !isNaN(items_id) && !isNaN(warehouses_id))
                {
                    $.ajax({
                        method: 'POST',
                        url   : '{{ route('ajax_warehouse_remove_items') }}',
                        data  : {
                            '_token'        : '{{ csrf_token() }}',
                            'items_id'      : items_id,
                            'count'         : count_items,
                            'warehouses_id' : warehouses_id
                        },
                        success: function (result) {
                            if(result === 'success')
                            {
                                alert('Списание завершено успешно!');
                                $('#custom-modal').toggle();
                                $('#reaload-table-data').html(`
                                     <table class="table table-bordered" id="dealers-table">
                                            <thead>
                                            <tr>
                                               <th>Название товара</th>
                                                <th>Код товара</th>
                                                <th>Баллы(1шт)</th>
                                                <th>Цена(1шт сум)</th>
                                                <th>Количество</th>
                                                <th></th>
                                            </tr>
                                            </thead>
                                        </table>
                                 `);
                                $('#dealers-table').DataTable({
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
                                    processing: true,
                                    serverSide: true,
                                    ajax: '{{ route('api_main_warehouses_list_items', ['id' => ($warehouses != null) ? $warehouses->id : null])  }}',
                                    columns: [
                                        { data: 'name', name: 'name' },
                                        { data: 'code', name: 'code' },
                                        { data: 'points', name: 'points' },
                                        { data: 'price', name: 'price' },
                                        @if($warehouses == null)
                                        { data: 'quantity', name: 'main_warehouses_items.quantity' },
                                        @else
                                        { data: 'quantity', name: 'dealers_warehouses_items.quantity' },
                                        @endif
                                        { data: 'action', name: 'action', orderable: false, searchable: false },
                                    ],
                                }).on( 'draw.dt', function () {
                                    $('.delete-items').click(function () {
                                        let parent = $(this).parent().parent();
                                        let items_name = ''; let items_count = 0;
                                        parent.children().each(function (elem, obj) {
                                            if(elem === 0)
                                                items_name = obj.innerHTML;
                                            if(elem === 4)
                                                items_count = obj.innerHTML;
                                        });
                                        $('#custom-modal').toggle();
                                        $("#items-delete-name").html(items_name);
                                        $("#items-delete-count").html(items_count);
                                        $("#confirm-custom-modal").attr('data-items-id', $(this).attr('data-items-id'));
                                    });
                                });
                            }
                            else
                                alert('Списание не было завершено. Перезагрузите страницу и попробуйте ещё раз');
                        },
                    });
                }
                else
                {
                    alert('Списание не завершено. Укажите корректное количество');
                    $('#custom-modal').toggle();
                }
            });

        });
    </script>

@endsection