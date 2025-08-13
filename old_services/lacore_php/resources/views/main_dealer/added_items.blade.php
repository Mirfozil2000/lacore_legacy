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
    <div class="row">
        <div class="col-12">
            <div class="card-box table-responsive">
                <h4 class="m-t-0 header-title"><b>Добавление товаров на основной склад</b></h4>
                <p class="text-muted font-13 m-b-30">
                В строке поиска введите название/код товара и нажмите кнопку добавить
                </p>
                <div class="panel-body d-flex">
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
                <h4 class="m-t-0 header-title"><b><span class="text-danger">Товары</span> которые будут добавлены на склад</b></h4>
                <div class="table-responsive">
                    <table class="table table-hover m-0 table-actions-bar">
                        <thead>
                        <tr>
                            <th>Код</th>
                            <th>Название</th>
                            <th>Количество</th>
                            <th>Действие</th>
                        </tr>
                        </thead>
                        <tbody id="added-items-table">
                        </tbody>
                    </table>
                    <div class="btn btn-primary mt-4" style="cursor: pointer" id="added_items_to_base">Добавить товары на основной склад</div>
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

                if(ISSET && ids.length > 0)
                {
                    $.ajax({
                        method : 'POST',
                        url    : '{{ route('ajax_warehouse_add_items') }}',
                        data   : {
                            '_token' : '{{csrf_token()}}',
                            'items'  : JSON.stringify(ids),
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
                                            <td>${data.items[i]['quantity']}</td>
                                            <td><span class='text-success'>ДОБАВЛЕНО</span></td>
                                        </tr>`
                                }
                                field.html(element+'<div class="mt-2">Все товары успешно добавлены</div>');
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
                        url    : '{{route('ajax_search_items')}}',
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
                        url    : '{{route('ajax_search_items_by_id')}}',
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
                                            <td><input class='form-control change_count_added_item items_count' value="1"></td>
                                            <td><span class='btn btn-danger delete_added_items' style="cursor: pointer">Убрать</span></td>
                                        </tr>`
                                $("#added-items-table").append(element);
                                $('.delete_added_items').click(function () {
                                    $(this).parent().parent().remove()
                                });
                                $('.change_count_added_item').keyup(function () {
                                    let val = parseInt($(this).val());
                                    if($(this).val() !== '')
                                        if(val === undefined || isNaN(val) || val < 0)
                                            alert('Некорретно указано количество товаров')
                                });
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

@endsection