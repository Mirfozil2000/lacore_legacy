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
                <h4 class="m-t-0 header-title d-flex justify-content-between">
                    <b>Детализация заказа <span class="text-danger">#{{ $order->id }}<span id="delete-text"></span></span></b>
                    <b>Статус: <span class="text-danger" id="orders-status">{{ $order->status->name }}</span></b>
                </h4>
                <hr>
                <div class="panel-body d-flex flex-column mt-3" >
                    <div class="d-flex justify-content-between" style="font-size: 1.2em">
                        <span>Номер заказа дистрибьютору: <b>#{{ $order->id }}</b><br>Дата заказа: <b>{{ mb_substr($order->created_at, 0, 16) }}</b>@if($order->moved()) (Заказ был перемещен) @endif</span>
                        <span>
                            Количество товаров: <b>{{ $quantity_items }}</b><br>
                            Сумма заказа: <b class="text-danger">{{ number_format($order_money, 0) }} сум</b><br>
                            Сумма баллов: <b class="text-danger">{{ $points_items }}</b>
                        </span>
                    </div>
                    <div class="d-flex justify-content-between" style="font-size: 1.2em; margin-top:20px;">
                        <span>Дилер: <b class="text-primary-purple">{{ $order->dealer->full_name }}</b><br>Склад дилера: <b class="text-primary-purple">{{ $order->warehouse->name }}</b></span>
                        <span>Заказ на дистрибьютора: <a class="text-primary-purple" href="{{ route('admin_user_page', ['id' => $order->distributor->id]) }}" ><b class="text-primary-purple">{{ $order->distributor->full_name }}</b></a><br>Звание дистрибьютора: <b class="text-primary-purple">{{ $order->distributor->role->name }}</b></span>
                    </div>
                    <h4 class="mt-4">Список товаров заказ</h4>
                    <div class="table-responsive">
                        <table class="table table-hover m-0 table-actions-bar table table-striped table-bordered">
                            <thead class="thead-default">
                            <tr>
                                <th>Название товара</th>
                                <th>Код товара</th>
                                <th>Акционный</th>
                                <th>Цена(1шт)</th>
                                <th>Балы(1шт)</th>
                                <th>Количество</th>
                            </tr>
                            </thead>
                            <tbody>
                            @foreach($order->items as $item)
                                <tr>
                                    <td>{{ $item->item->name }}</td>
                                    <td>{{ $item->item->code }}</td>
                                    <td>{{ ($item->promotion == true ? 'Да' : 'Нет') }}</td>
                                    <td>{{ $item->price }}</td>
                                    <td>{{ $item->points }}</td>
                                    <td>{{ $item->quantity }}</td>
                                </tr>
                            @endforeach
                            </tbody>
                        </table>
                    </div>
                    <div class="d-flex mt-3 justify-content-between">
                        @if($order->distributors_orders_status_id > 1)
                            <div>
                            @if($order->is_deletable())
                                <div class="btn btn-danger" style="cursor: pointer" id="delete-distributor-order">Удалить заказ</div>
                            @else
                                <b>*Нельзя удалить заказ, прошло больше 24 часов с момента создания</b>
                            @endif

                            @if(Auth::user()->roles_id == 1 && $order->is_movable())
                                <div class="btn btn-warning" style="cursor: pointer" id="move-distributor-order">Перевести на прошлый месяц</div>
                            @endif
                            </div>
                        @endif
                    </div>
                </div>
            </div>
        </div>
    </div>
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

    <script src="{{ asset('plugins/custombox/js/custombox.min.js') }}"></script>
    <script src="{{ asset('plugins/custombox/js/legacy.min.js') }}"></script>

    <script src="{{ asset('plugins/switchery/switchery.min.js') }}"></script>
    <script src="{{ asset('plugins/bootstrap-tagsinput/js/bootstrap-tagsinput.min.js') }}"></script>
    <script src="{{ asset('plugins/select2/js/select2.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-select/js/bootstrap-select.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-filestyle/js/bootstrap-filestyle.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-touchspin/js/jquery.bootstrap-touchspin.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-maxlength/bootstrap-maxlength.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('assets/pages/jquery.form-advanced.init.js') }}" type="text/javascript"></script>


    <script>
        $(document).ready(function () {
            $("#delete-distributor-order").click(function () {
                $(this).off('click'); $(this).remove();
                $.ajax({
                    method: 'GET',
                    url   : '{{ route('dealer_orders_delete', ['id' => $order->id]) }}',
                    success: function (result) {
                        if(result === 'success')
                        {

                            $("#orders-status").html('УДАЛЕН');
                            $("#delete-text").html('(УДАЛЕН)');
                            alert('Заказ успешно удален из системы');
                        }
                        else
                            alert('Произошла ошибка при удалении заказа. Перезагрузите страницу и попробуйте ещё раз')
                    }
                });
            });

            $("#move-distributor-order").click(function () {
                $(this).off('click'); $(this).remove();
                $.ajax({
                    method: 'GET',
                    url   : '{{ route('admin_api_move_transaction', ['id' => $order->id]) }}',
                    success: function (result) {
                        if(result === 'success')
                        {
                            $("#orders-status").html('ПЕРЕНОСИТСЯ НА ПРОШЛЫЙ МЕСЯЦ');
                            $("#delete-text").html('(ПЕРЕНОСИТСЯ НА ПРОШЛЫЙ МЕСЯЦ)');
                            alert('Заказ будет перенесен на прошлый месяц');

                            setTimeout(() => { window.location = ''}, 1500)
                        }
                        else
                            alert('Произошла ошибка при переносе заказа. Перезагрузите страницу и попробуйте ещё раз')
                    }
                });
            });
        });
    </script>
@endsection