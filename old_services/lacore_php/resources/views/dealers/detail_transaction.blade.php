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
                    <b>Детализация заказа <span class="text-danger">#{{ $transaction->id }}<span id="delete-text"></span></span></b>
                    <b>Статус: <span class="text-danger" id="orders-status">{{ $transaction->status->name }}</span></b>
                </h4>
                <hr>
                <div class="panel-body d-flex flex-column mt-3" >
                    <div class="d-flex justify-content-between" style="font-size: 1.2em">
                        <span>Транзакция: <b>#{{ $transaction->id }}</b><br>Дата заказа: <b>{{ mb_substr($transaction->created_at, 0, 16) }}</b></span>
                        <span>
                            Количество товаров: <b>{{ $transaction->quantity }}</b><br>
                            Сумма заказа: <b class="text-danger">{{ number_format($transaction_money, 0) }} сум</b><br>
                            Сумма баллов: <b class="text-danger">{{ $transaction_points }}</b>
                        </span>
                    </div>
                    <div class="d-flex justify-content-between" style="font-size: 1.2em">
                        <span>Дилер-заказчик: <b>{{ $transaction->dealer->full_name }}</b><br>Заказ на склад: <b>{{ $transaction->warehouse->name }}</b></span>
                    </div>
                    <h4 class="mt-4">Список товаров заказ</h4>
                    <div class="table-responsive">
                        <table class="table table-hover m-0 table-actions-bar table table-striped table-bordered">
                            <thead class="thead-default">
                            <tr>
                                <th>Название товара</th>
                                <th>Код товара</th>
                                <th>Цена(1шт)</th>
                                <th>Балы(1шт)</th>
                                <th>Количество</th>
                            </tr>
                            </thead>
                            <tbody>
                            @foreach($transaction->items as $item)
                                <tr>
                                    <td>{{ $item->items->name }}</td>
                                    <td>{{ $item->items->code }}</td>
                                    <td>{{ $item->price }}</td>
                                    <td>{{ $item->items->points }}</td>
                                    <td>{{ $item->quantity }}</td>
                                </tr>
                            @endforeach
                            </tbody>
                        </table>
                    </div>
                    <div class="d-flex mt-3 justify-content-between">
                        @if($transaction->warehouses_orders_status_id > 1)
                            <div><b>*Редактировать заказ нельзя. Но вы можете удалить его, пока он не прошел проверку</b></div>
                            <div class="btn btn-danger" style="cursor: pointer" id="delete-transaction">Удалить заказ</div>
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
            $("#delete-transaction").click(function () {
                $.ajax({
                    method: 'GET',
                    url   : '{{ route('dealer_transaction_delete', ['id' => $transaction->id]) }}',
                    success: function (result) {
                        if(result === 'success')
                        {
                            $("#delete-transaction").remove();
                            $("#orders-status").html('УДАЛЕН');
                            $("#delete-text").html('(УДАЛЕН)');
                            alert('Заказ успешно удален из системы');
                        }
                        else
                            alert('Произошла ошибка при удалении заказа. Перезагрузите страницу и попробуйте ещё раз')
                    }
                });
            });
        });
    </script>
@endsection