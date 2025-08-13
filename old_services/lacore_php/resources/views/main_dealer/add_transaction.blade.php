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

    <link href="{{ asset('plugins/custombox/css/custombox.min.css') }}" rel="stylesheet">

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
    <style>
        .hover-search-item
        {
            padding:10px; font-size: 1em;
            transition: all 0.1s linear;
            font-family: "Open Sans", sans-serif;
        }
        .hover-search-item:hover
        {
            background: rgba(12, 166, 246, 0.24);
            cursor: pointer;
        }
    </style>
@endsection


@section('content_include')
    <div class="row" id="addable-place">
        <div class="col-12">
            <div class="card-box table-responsive">
                <h4 class="m-t-0 header-title"><b>Создание заказа на товары</b></h4>
                <p class="text-muted font-13 m-b-30">
                    Ниже выберите ЯТТ куда будут добавлены товары.<br>После, в строке поиска введите название/код товара и нажмите кнопку добавить. Добавив все товары, нажмите кнопку 'Создать заказ и Отгрузить'.<br>После, все товары будут начислены выбранному ЯТТ
                </p>
                <div class="panel-body d-flex">
                    <div class="col-12">
                        <select id="warehouses-transaction-id" class="form-control" name="regions_id" style="background: #64c5b1c7;color: black;font-size: 1.1em;font-weight: 500;">
                            @foreach($warehouses as $warehouse)
                                <option value="{{ $warehouse->id }}">{{ $warehouse->name }}</option>
                            @endforeach
                        </select>
                        <small>Выберите ЯТТ</small>
                    </div>
                </div>
                <div class="panel-body d-flex mt-4">
                    <div class="col-12">
                        <input class="form-control" id="items_search" placeholder="Поиск по товарам">
                        <small>Введите название/код</small>

                        <div id="search_result_field" class="d-flex flex-column" style="color:black; background-color: #eeeeee;">

                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div> <!-- end row -->


    <div class="row" id="added-item-list" style="display: none">
        <div class="col-12">
            <div class="card-box table-responsive">
                <h4 class="m-t-0 header-title"><b><span class="text-danger">Товары</span> в вашем заказе</b></h4>
                <div class="table-responsive">
                    <table class="table table-hover m-0 table-actions-bar">
                        <thead>
                        <tr>
                            <th>Код</th>
                            <th>Название</th>
                            <th>Цена(1шт)</th>
                            <th>Количество</th>
                            <th>Действие</th>
                        </tr>
                        </thead>
                        <tbody id="added-items-table">
                        </tbody>
                    </table>
                    <div class="btn btn-primary mt-4" style="cursor: pointer" id="added_items_to_base">Создать заказ и отгрузить товар</div>
                    <div class="d-flex" style="margin-top:24px;">
                        <div>
                            <span class="text-primary-purple" style="font-size: 1.1em; margin-right: 10px;">Баллы заказа: <b id="order_data_points">0</b> б, </span>
                            <span class="text-primary-purple" style="font-size: 1.1em">Сумма заказа: <b id="order_data_money">0</b> сум</span>
                        </div>
                        <div class="text-primary-purple mt-2" style="font-weight: 600; font-size: 1.25em; margin-left:10px" id="message-result"></div>
                    </div>
                </div>
            </div>
        </div>
    </div> <!-- end row -->

    <div class="row">
        <div class="col-12">
            <div class="card-box table-responsive">
                <h4 class="m-t-0 header-title"><b>Все <span class="text-danger">активные</span> заказы</b></h4>
                <div class="panel-body" id="reaload-table-data">
                    <table class="table table-bordered" id="transactions-table">
                        <thead>
                        <tr>
                            <th></th>
                            <th>ID Заказа</th>
                            <th>Кому</th>
                            <th>Сколько товаров</th>
                            <th>На сумму</th>
                            <th>Дата</th>
                            <th>Статус</th>
                            <th>Действие</th>
                        </tr>
                        </thead>
                    </table>
                </div>
            </div>
        </div>
    </div> <!-- end row -->

    <a href="#custom-modal" class="btn btn-secondary waves-effect w-md m-r-5 m-b-10" data-animation="fadein" data-plugin="custommodal"
       data-overlaySpeed="200" data-overlayColor="#36404a" id="my-modal-hide" style="width: 0 !important; height: 0 !important; padding:0 !important; margin: 0 !important;"></a>
@endsection

@section('javascript_include')
    <!-- Modal -->
    <div id="custom-modal" class="modal-demo">
        <button type="button" class="close" onclick="Custombox.close();">
            <span>&times;</span><span class="sr-only">Close</span>
        </button>
        <h4 class="custom-modal-title text-danger">Внимание!</h4>
        <div class="custom-modal-text">
            При создании заказа произошла ошибка. Вы пытаетесь заказать товар, которого нет в нужном количестве на основном складе.
            <div class="d-flex mt-3 justify-content-between">
                <span id="items-error-name"></span>
                <span id="items-error-count"></span>
            </div>
            <div class="mt-2" id="items-your-count"></div>
        </div>
    </div>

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

    <script src="{{ asset('plugins/custombox/js/custombox.min.js') }}"></script>
    <script src="{{ asset('plugins/custombox/js/legacy.min.js') }}"></script>



    <script src="{{ asset('plugins/switchery/switchery.min.js') }}"></script>
    <script src="{{ asset('plugins/bootstrap-tagsinput/js/bootstrap-tagsinput.min.js') }}"></script>
    <script src="{{ asset('plugins/select2/js/select2.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-select/js/bootstrap-select.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-filestyle/js/bootstrap-filestyle.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-touchspin/js/jquery.bootstrap-touchspin.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-maxlength/bootstrap-maxlength.min.js') }}" type="text/javascript"></script>
    <script type="text/javascript" src="{{ asset('assets/pages/jquery.form-advanced.init.js') }}"></script>


    <script>
        $(document).ready(function () {
            $("#added_items_to_base").click(function () {
                let ISSET = false; let ids = [];
                $('.added-item-element').each(function () {
                    let id = parseInt($(this).attr('data-item-id'));
                    let count = $(this).children().find('.items_count').val();
                    ids.push({id: id, count: count});
                    ISSET = true;
                });
                let warehouses_id = $("#warehouses-transaction-id").val();

                if(ISSET && ids.length > 0)
                {
                    $.ajax({
                        method : 'POST',
                        url    : '{{ route('main_warehouses_transaction_create_post') }}',
                        data   : {
                            '_token' : '{{csrf_token()}}',
                            'items'  : JSON.stringify(ids),
                            'warehouses_id' : warehouses_id,
                        },
                        success: function (result) {
                            let data = JSON.parse(result);
                            if(data.state === 'success')
                            {
                                let field = $('#added-items-table');
                                field.html(''); element = '';
                                for (i in data.items)
                                {
                                    element += `<tr>
                                            <td>${data.items[i]['code']}</td>
                                            <td>${data.items[i]['name']}</td>
                                            <td>${data.items[i]['price']}</td>
                                            <td>${data.items[i]['quantity']}</td>
                                            <td><span class='text-success'>ДОБАВЛЕНО В ЗАКАЗ</span></td>
                                        </tr>`
                                }
                                $('#addable-place').remove();
                                field.html(element);
                                $("#message-result").html('<div class="mt-2">Заказ создан. Товары добавлены указаному ЯТТ и так же были списаны с Основного Склада</div>');
                                $("#added_items_to_base").remove();
                            }
                            else
                            {
                                if(data.state === 'no-items-in-main-warehouses')
                                {
                                    $('#my-modal-hide').trigger('click');
                                    $('#items-error-name').html('Товар: <b>'+data.item+'</b>');
                                    $('#items-error-count').html('На складе: <b>'+data.main_warehouses_count+' штук</b>');
                                    $('#items-your-count').html('Вы пытаетесь добавить: <b>'+data.your_count+' единицу</b>');
                                }
                                else
                                    alert('Произошла ошибка при создании заказ. Перезагрузите страницу и попробуйте ещё раз');
                            }
                        },
                    });
                }
            });

            $('#items_search').keyup(function () {
                let val = $(this).val();
                if(val !== '' && val.length >= 2)
                {
                    $.ajax({
                        method : 'POST',
                        url    : '{{route('ajax_search_items', ['mode' => 'only_main'])}}',
                        data   : {
                            '_token' : '{{csrf_token()}}',
                            'value'  : val
                        },
                        success: function (result) {
                            let data = JSON.parse(result);

                            let field = $('#search_result_field'); field.html('');
                            if(data.state === 'success')
                            {
                                let html = '';
                                for(i in data.items)
                                {
                                    html += `<div class='d-flex justify-content-between hover-search-item add_item_button' data-item-id='${data.items[i]['id']}'>
                                                   <span>(Код:${data.items[i]['code']}) ${data.items[i]['name']}</span>
                                                   <span style="cursor:pointer; color:blueviolet" >Добавить</span>
                                             </div>`
                                }
                                field.html(html);
                                register_click_by_search_item();
                            }
                            else
                                field.html('');
                        }
                    });
                }
                else
                    $('#search_result_field').html('')
            })
        });

        function register_click_by_search_item() {
            $('.add_item_button').click(function () {
                let item_id = parseInt($(this).attr('data-item-id'));
                let FLAG = true;

                $('.added-item-element').each(function (i, obj) {
                    let id = parseInt($(this).attr('data-item-id'));
                    if (id === item_id)
                        FLAG = false;
                });

                if(FLAG)
                {
                    $('#added-item-list').show();

                    $.ajax({
                        method : 'POST',
                        url    : '{{route('ajax_search_items_by_id', ['mode' => 'main_warehouses'])}}',
                        data   : {
                            '_token' : '{{csrf_token()}}',
                            'id'  : item_id
                        },
                        success: function (result) {
                            let data = JSON.parse(result);
                            if (data.state === 'success')
                            {
                                element = `<tr class="added-item-element" id='item_elemet_${data.item['id']}' data-item-id='${data.item['id']}'>
                                            <td>${data.item['code']}</td>
                                            <td>${data.item['name']}</td>
                                            <td>${data.item['price']}</td>
                                            <td><input class='form-control change_count_added_item items_count' value="1"  id="count_items_${data.item['id']}"></td>
                                            <td><span class='btn btn-danger delete_added_items'  id='remove_button_${data.item['id']}' style="cursor: pointer" data-id="${data.item['id']}" data-price="${data.item['price']}" data-points="${data.item['points']}">Убрать</span></td>
                                        </tr>`
                                $("#added-items-table").append(element);
                                $('.delete_added_items').off('click');
                                $('.delete_added_items').click(function () {
                                    let count  = parseInt($("#count_items_"+$(this).attr('data-id')).val());
                                    let price  = parseInt($(this).attr('data-price'))*count;
                                    let points = parseFloat($(this).attr('data-points'))*count;

                                    let money = $("#order_data_money");
                                    let points_block = $("#order_data_points");

                                    money.html( parseInt(money.html())-parseInt(price) );
                                    points_block.html( parseFloat(points_block.html())-parseFloat(points) );
                                    $(this).parent().parent().remove()
                                });
                                $('.change_count_added_item').off('keyup');
                                $('.change_count_added_item').keyup(function () {
                                    let val = parseInt($(this).val());
                                    if($(this).val() !== '')
                                        if(val === undefined || isNaN(val) || val < 0)
                                            alert('Некорретно указано количество товаров');
                                        else if(!isNaN(parseInt(val)) && parseInt(val) !== undefined)
                                        {
                                            let i = 0;
                                            $('.added-item-element').each(function ()
                                            {
                                                let id = this.getAttribute('data-item-id');
                                                let data   = $('#remove_button_'+id);
                                                let price  = parseInt(data.attr('data-price'));
                                                let points = parseFloat(data.attr('data-points'));
                                                let count  = parseInt($("#count_items_"+id).val());

                                                let money = $("#order_data_money");
                                                let points_block = $("#order_data_points");
                                                if(i === 0)
                                                {
                                                    money.html(price*count);
                                                    points_block.html(points*count);
                                                }
                                                else
                                                {
                                                    money.html(parseInt(money.html())+parseInt(price*count));
                                                    points_block.html(parseFloat(points_block.html())+parseFloat(points*count));
                                                }

                                                i++;
                                            });
                                        }
                                });
                                let money = $("#order_data_money");
                                let points = $("#order_data_points");
                                money.html(parseInt(money.html())+parseInt(data.item['price']));
                                points.html(parseFloat(points.html())+parseFloat(data.item['points']));
                            }
                        },
                    });
                }
                else
                {
                    alert('Такой товар уже находится в таблице')
                }

            });
        }
    </script>

    <script id="details-transaction" type="text/x-handlebars-template">
        @verbatim
        <table class="table details-table" id="purchases-{{id}}">
            <thead>
            <tr>
                <th>Код</th>
                <th>Название</th>
                <th>Цена</th>
                <th>Количество</th>
            </tr>
            </thead>
        </table>
        @endverbatim
    </script>

    <script>
        $(document).ready(function () {
            let template = Handlebars.compile($("#details-transaction").html());
            let table = $('#transactions-table').DataTable({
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
                ajax: '{{ route('main_warehouses_api_active_transactions') }}',
                columns: [
                    {
                        "className":      'details-control',
                        "orderable":      false,
                        "searchable":     false,
                        "data":           null,
                        "defaultContent": ''
                    },
                    { data: 'id', name: 'warehouses_orders.id' },
                    { data: 'name', name: 'warehouses.name'},
                    { data: 'quantity', name: 'warehouses_orders.quantity'},
                    { data: 'sum', name: 'sum', searchable: false, orderable: false, },
                    { data: 'created_at', name: 'warehouses_orders.created_at' },
                    { data: 'warehouses_orders_status_id', name: 'warehouses_orders.warehouses_orders_status_id', render : function(data, type, row)
                        {
                            if(data === 'Отгружен в ЯТТ')
                                return '<span class="text-success" style="font-weight: bold">'+data+'</span>';
                            else if(data === 'Ожидает проверки')
                                return '<span class="text-danger"  style="font-weight: bold">'+data+'</span>';
                            return '<span class="text-warning"  style="font-weight: bold">'+data+'</span>';
                        }
                    },
                    { data: 'action', name: 'action', orderable: false, searchable: false },
                ],
                order: [[1, 'asc']],
            });


            // Add event listener for opening and closing details
            $('#transactions-table tbody').on('click', 'td.details-control', function () {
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
                        {data: 'code', name: 'items.code'},
                        {data: 'name', name: 'items.name'},
                        {data: 'price', name: 'warehouses_orders_items.price'},
                        {data: 'quantity', name: 'warehouses_orders_items.quantity'}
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