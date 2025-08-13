@extends('layouts.app')

@section('css_include')
    <link rel="shortcut icon" href="{{ asset('assets/images/favicon.ico') }}">
    <link href="{{ asset('assets/css/bootstrap.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/icons.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/metismenu.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/style.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/bootstrap-tagsinput/css/bootstrap-tagsinput.css') }}" rel="stylesheet" />
    <link href="{{ asset('plugins/bootstrap-select/css/bootstrap-select.min.css') }}" rel="stylesheet" />
    <link href="{{ asset('plugins/select2/css/select2.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/bootstrap-touchspin/css/jquery.bootstrap-touchspin.min.css') }}" rel="stylesheet" />
    <link rel="stylesheet" href="{{ asset('plugins/switchery/switchery.min.css') }}">
    <
    <style>
        .ajax_search_list
        {
            list-style: none;
            margin: 0;
            padding: 0;
            background: #d4d4d4;
        }

        .ajax_search_list li
        {
            font-weight: bold;
            padding:5px 10px;
            cursor: pointer;
            transition: all 0.2s linear;
        }

        .ajax_search_list li:hover
        {
            background: white;
        }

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
        <div class="col-md-12">
            <div class="card-box" style="padding-bottom: 50px;">
                <h4 class="m-t-0 header-title card-box-title mb-3" id="order-h3-name">Создание заказа дистрибьюторам</h4>
                <p class="text-muted m-b-30 font-13" id="p-disable">
                    Ниже вы должны выбрать дистрибьютора (который работает на ваше складе), выбрать товары, которые будут ему переведены и форму оплаты
                </p>

                <div id="wizard-callbacks">

                    <fieldset title="1">
                        <legend>Выберите дистрибьютора</legend>

                        <div class="row m-t-20">
                            <div class="col-sm-6">
                                <div class="form-group">
                                    <label for="parent_id">Поиск по Ф.И.О или регистрационному номеру(ID):</label>
                                    <input id="distributors_name" autocomplete="off" type="text" class="form-control" name="distributors_id" placeholder="Введите имя или ID пользователя">
                                    <small>*Только активыне дистрибьюторы. В поле ввода должен стоять ID дистрибьютора</small>
                                </div>
                                <div id="distributors_list" style="width: 100%;display: block;margin-top: -13px; z-index: 99999;color: black;">
                                </div>
                            </div>
                            <div class="col-sm-6">
                                <div class="d-flex flex-column" style="margin-top: 15px;">
                                    <h4>Выберите дистрибьютора</h4>
                                    <p class="d-flex flex-column">
                                        <span>Зачислить товары можно только дистрибьюторам склада: <b class="text-success">{{ $warehouses->name }}</b></span>
                                        <span>Все баллы за товары будут начислены данному дистрибьютору</span>
                                    </p>
                                    <p class="d-flex flex-column">
                                        <span class="d-flex justify-content-between">
                                            Всего дистрибьюторов работают на складе: <b style="padding-right: 100px;">{{ $distributors_all }}</b>
                                        </span>
                                        <span class="d-flex justify-content-between">
                                            Активных дистрибьюторов на складе: <b style="padding-right: 100px;">{{ $distributors_active }}</b>
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>

                    </fieldset>

                    <fieldset title="2">
                        <legend>Выберите товары</legend>

                        <div class="row m-t-20">
                            <div class="col-sm-12">
                                <input class="form-control" id="items_search" placeholder="Поиск по товарам">
                                <small>Введите название/код</small>

                                <div id="search_result_field" class="d-flex flex-column" style="color:black; background-color: #eeeeee;">

                                </div>
                            </div>

                            <div class="col-12 mt-4" id="added-item-list" style="display: none">
                                <div class="card-box table-responsive">
                                    <h4 class="m-t-0 header-title"><b><span class="text-danger">Товары</span> в заказе</b></h4>
                                    <div class="table-responsive">
                                        <table class="table table-hover m-0 table-actions-bar">
                                            <thead>
                                            <tr>
                                                <th>Код</th>
                                                <th>Название</th>
                                                <th>Баллы(1шт)</th>
                                                <th>Остаток</th>
                                                <th>Акционный</th>
                                                <th>Цена(1шт)</th>
                                                <th>Количество</th>
                                                <th>Действие</th>
                                            </tr>
                                            </thead>
                                            <tbody id="added-items-table">
                                            </tbody>
                                        </table>
                                        <div class="d-flex justify-content-between">
                                            <div class="d-flex" style="margin-top:24px;">
                                                <div>
                                                    <span class="text-primary-purple" style="font-size: 1.1em; margin-right: 10px;">Баллы заказа: <b id="order_data_points">0</b> б, </span>
                                                    <span class="text-primary-purple" style="font-size: 1.1em">Сумма заказа: <b id="order_data_money">0</b> сум</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </fieldset>

                    <fieldset title="3">
                        <legend>Метод оплаты</legend>

                        <div class="row m-t-20">
                            <div class="col-sm-6" style="padding-left: 75px;">

                                <div class="d-flex flex-column" style="margin-top: 15px;">
                                    <h4>Метод оплаты товаров</h4>
                                    <p class="d-flex flex-column">
                                        <span>Деньги за товары будут списаны с вашего кошелька<br>Ваш текущий баланс: <b class="text-danger">{{ number_format(Auth::user()->wallet->money, 0) }} сум</b></span>
                                        <span>Так же вы можете списать часть суммы (или всю) с кошелька дистрибьютора</span>
                                    </p>
                                    <p class="d-flex flex-column">
                                        <span class="d-flex justify-content-between">
                                            Заказа на дистрибьютора: <b style="padding-right: 100px;" id="distributors-order-name"></b>
                                        </span>
                                        <span class="d-flex justify-content-between">
                                            На кошельке дистрибьютора: <b style="padding-right: 100px;" id="distributors-order-money"></b>
                                        </span>
                                    </p>
                                </div>

                                <div class="form-group mt-4">
                                    <label>С кошелька дистрибьютора</label>
                                    <div class="input-group">
                                        <span class="input-group-addon"><i class="mdi mdi-currency-btc"></i></span>
                                        <input type="text" class="form-control" id="money-from-distributor" placeholder="Списать с кошелька дистрибьютора">
                                    </div>
                                    <small>*Сумма не должна превышать баланса кошелька</small>
                                </div>
                            </div>
                            <div class="col-sm-1"></div>
                            <div class="col-sm-5">
                                <div class="d-flex flex-column" style="margin-top: 15px;">
                                    <h4>Информация по заказу</h4>
                                    <p class="d-flex flex-column">
                                        <span>Заказа на сумму: <b class="text-danger" id="orders-final-price"></b></span>
                                        <span>Количество товаров в заказе: <b id="order-final-count"></b></span><br><br>
                                    </p>
                                    <p class="d-flex flex-column">
                                        <span class="d-flex justify-content-between">
                                            Дистрибьютору будет начислено баллов: <b style="padding-right: 100px;" id="distributors-points"></b>
                                        </span>
                                    </p>
                                    <div style="margin-top: 95px !important;padding-right: 60px;" class="d-flex justify-content-end flex-column">
                                        <div id="no-money-error" class="text-danger" style="font-size: 1.6em; display: none;font-weight: 600;margin-top: -25px;">У вас не хватает денег на кошельке</div>
                                        <div class="d-flex justify-content-end">
                                            <button type="submit" class="btn btn-primary mt-4" id="create-order" style="display: none; cursor:pointer">Создать заказ</button>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </fieldset>

                    <button type="submit" class="btn btn-primary stepy-finish" style="display: none"></button>
                </div>

                <div id="order_result" style="display: none">
                    <div class="row">
                        <!-- Дилерские детали -->
                        <div class="col-lg-5">
                            <div class="d-flex flex-column">
                                <div class="d-flex justify-content-between">
                                    <div>Заказ сделан дилером:</div>
                                    <div><b>{{ Auth::user()->full_name }}</b></div>
                                </div>
                                <div class="d-flex justify-content-between">
                                    <div>Склад:</div>
                                    <div><b class="text-primary-purple">{{ Auth::user()->warehouses->warehouse->name }}</b></div>
                                </div>
                                <div class="d-flex justify-content-between">
                                    <div>Списано с кошелька дилера:</div>
                                    <div><b class="text-danger" id="money-from_dealer"></b></div>
                                </div>

                                <div class="d-flex justify-content-between">
                                    <div>Дата заказа:</div>
                                    <div><b id="order-date"></b></div>
                                </div>

                                <div class="d-flex justify-content-between">
                                    <div>Сумма заказа:</div>
                                    <div><b id="order-final-price"></b></div>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-2"></div>
                        <!-- Дистрибьюторские детали -->
                        <div class="col-lg-5">
                            <div class="d-flex flex-column">
                                <div class="d-flex justify-content-between">
                                    <div>Дистрибьютор-заказчик:</div>
                                    <div><b class="text-primary-purple" id="order-distributor-name"></b></div>
                                </div>
                                <div class="d-flex justify-content-between">
                                    <div>Списано с кошелька дистрибьютора:</div>
                                    <div><b class="text-danger" id="order-distributor-money"></b></div>
                                </div>
                                <div class="d-flex justify-content-between">
                                    <div>Начислено товаров:</div>
                                    <div><b id="order-distributor-count-items"></b></div>
                                </div>
                                <div class="d-flex justify-content-between">
                                    <div>Начислено баллов:</div>
                                    <div><b class="text-danger" id="order-distributor-points"></b></div>
                                </div>
                            </div>
                        </div>

                        <div class="col-lg-12">
                            <div class="card-box table-responsive mt-5">
                                <h4 class="m-t-0 header-title"><b><span class="text-danger">Товары</span> в заказе</b></h4>
                                <div class="table-responsive">
                                    <table class="table table-hover m-0 table-actions-bar">
                                        <thead>
                                        <tr>
                                            <th>Код</th>
                                            <th>Название</th>
                                            <th>Баллы(1шт)</th>
                                            <th>Акционный</th>
                                            <th>Цена(1шт)</th>
                                            <th>Количество</th>
                                        </tr>
                                        </thead>
                                        <tbody id="order-items-table">
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
@endsection

@section('javascript_include')
    <script src="{{ asset('assets/js/modernizr.min.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.min.js') }}"></script>
    <script src="{{ asset('assets/js/tether.min.js') }}"></script>
    <script src="{{ asset('assets/js/bootstrap.min.js') }}"></script>
    <script src="{{ asset('assets/js/metisMenu.min.js') }}"></script>
    <script src="{{ asset('assets/js/waves.js') }}"></script>
    <script src="{{ asset('plugins/switchery/switchery.min.js') }}"></script>
    <script src="{{ asset('plugins/bootstrap-tagsinput/js/bootstrap-tagsinput.min.js') }}"></script>
    <script src="{{ asset('plugins/select2/js/select2.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-select/js/bootstrap-select.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-filestyle/js/bootstrap-filestyle.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-touchspin/js/jquery.bootstrap-touchspin.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-maxlength/bootstrap-maxlength.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('assets/js/jquery.slimscroll.js') }}"></script>
    <script src="{{ asset('plugins/jquery.stepy/jquery.stepy.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('assets/js/jquery.core.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.app.js') }}"></script>

    <script>
        let create_order_flag = 0;
        function create_order() {
            if(create_order_flag == 1)
                return 0;
            else
                create_order_flag = 1;

            let distributor_id = parseInt($("#distributors_name").val());
            let items_list = [];
            $(".added-item-element").each(function (index, element) {
                let item_id = element.getAttribute('data-item-id');
                let promotion_check = $('#promotion-input-'+item_id).prop('checked');
                let promotion_price = $('#promotion-price-'+item_id).attr('data-money');
                let count_items     = $('#added-items-count-'+item_id).val();

                if(promotion_check)
                    promotion_price = $('#promotion-item-price-'+item_id).val();

                items_list.push({
                    'item_id' : item_id,
                    'promotion_check' : promotion_check,
                    'promotion_price' : promotion_price,
                    'count_items'     : parseInt(count_items),
                });
            });
            let sending_data = {
                'distributors_id'    : distributor_id,
                'items'              : items_list,
                'money_from_wallet'  : $('#money-from-distributor').val(),
                'command'            : 'create_order',
            };

            $.ajax({
                method : "POST",
                url    : '{{ route('dealer_api_create_order') }}',
                data   : {
                    '_token' : '{{ csrf_token() }}',
                    'data'   : JSON.stringify(sending_data),
                },
                success: function (result) {
                    let data = JSON.parse(result);
                    //Если данные указаны верно
                    if(data.state === 'success')
                    {
                        $("#wizard-callbacks-header").remove();
                        $('#wizard-callbacks').remove();
                        $('#order_result').css('display', 'block');
                        $("#p-disable").remove();
                        $('#order-h3-name').html(`Заказ <span class='text-danger'>#${data.order}</span> успешно создан`);
                        $("#money-from_dealer").html(data.money_from_dealer+' сум');
                        $("#order-date").html(data.date);
                        $("#order-distributor-name").html(data.distributor);
                        $("#order-distributor-money").html(data.money_from_distributor+' сум');
                        $("#order-distributor-count-items").html(data.count_items);
                        $("#order-distributor-points").html(data.items_points);
                        $("#order-final-price").html(data.items_sum+' сум');

                        let table_data = '';
                        for(number in data.items)
                        {
                            let promotion = (parseInt(data.items[number].promotion) === 1) ? 'Да' : 'Нет';
                            table_data += `
                                <tr>
                                    <td>${data.items[number].code}</td>
                                    <td>${data.items[number].name}</td>
                                    <td>${data.items[number].points}</td>
                                    <td>${promotion}</td>
                                    <td>${data.items[number].price}</td>
                                    <td>${data.items[number].quantity}</td>
                                </tr>
                            `;
                        }
                        $("#order-items-table").html(table_data);
                    }
                    else if(data.state === 'no-money') //Не хватает денег на кошельке дилера
                    {
                        $("#no-money-error").html('Недостаточно денег на вашем кошельке');
                        $("#no-money-error").css('display', 'block');
                    }
                    else if(data.state === 'no-distributor-money')
                    {
                        $("#no-money-error").html(`На кошельке дистрибьютора нет нужной суммы.
                                <br>Вы пытаетесь списать: ${data.distributor_from_wallet} сум
                                <br>На кошельке дистрибьютора: ${data.distributor_money} сум`);
                        $("#no-money-error").css('display', 'block');
                    }
                    else if(data.state === 'incorrect-distributor-money')
                    {
                        $("#no-money-error").html('Вы пытаетесь снять с кошелька дистрибьютора больше денег, чем стоимость заказа');
                        $("#no-money-error").css('display', 'block');
                    }
                    else
                    {
                        alert('Произошла ошибка. Перезагрузите страницу и попробуйте ещё раз');
                    }

                }
            });
        }

        function prepare_data()
        {
            let distributor_id = parseInt($("#distributors_name").val());
            let items_list = [];
            $(".added-item-element").each(function (index, element) {
                let item_id = element.getAttribute('data-item-id');
                let promotion_check = $('#promotion-input-'+item_id).prop('checked');
                let promotion_price = $('#promotion-price-'+item_id).attr('data-money');
                let count_items     = $('#added-items-count-'+item_id).val();

                if(promotion_check)
                    promotion_price = $('#promotion-item-price-'+item_id).val();

                items_list.push({
                    'item_id' : item_id,
                    'promotion_check' : promotion_check,
                    'promotion_price' : promotion_price,
                    'count_items'     : count_items,
                });
            });
            let sending_data = {
                'distributors_id' : distributor_id,
                'items'           : items_list,
                'money'           : 0,
                'command'         : 'check_data',
            };

            $.ajax({
                method : "POST",
                url    : '{{ route('dealer_api_prepare_order_data') }}',
                data   : {
                    '_token' : '{{ csrf_token() }}',
                    'data'   : JSON.stringify(sending_data),
                },
                success: function (result) {
                    let data = JSON.parse(result);
                    //Если данные указаны верно
                    if(data.state === 'success')
                    {
                        $("#distributors-order-name").html(data.distributor_name);
                        $("#distributors-order-money").html(data.distributor_money+' сум');
                        $("#orders-final-price").html(data.items_sum+' сум');
                        $("#order-final-count").html(data.count_items);
                        $("#distributors-points").html(data.items_points);

                        $("#create-order").css('display', 'inline-block');
                        $("#no-money-error").css('display', 'none');


                    }
                    else if(data.state === 'no-money') //Не хватает денег на кошельке дилера
                    {
                        $("#distributors-order-name").html(data.distributor_name);
                        $("#distributors-order-money").html(data.distributor_money+' сум');
                        $("#orders-final-price").html(data.items_sum+' сум');
                        $("#order-final-count").html(data.count_items);
                        $("#distributors-points").html(data.items_points);

                        $("#create-order").css('display', 'none');
                        $("#no-money-error").css('display', 'block');
                    }
                    else if(data.state === 'no-item-in-warehouses')
                    {
                        $("#distributors-order-name").html(data.distributor_name);
                        $("#distributors-order-money").html(data.distributor_money+' сум');
                        $("#orders-final-price").html(data.items_sum+' сум');
                        $("#order-final-count").html(data.count_items);
                        $("#distributors-points").html(data.items_points);

                        $("#create-order").css('display', 'none');
                        $("#no-money-error").html('Недостаточно товаров на вашем складе. Вы пытаетесь продать больше, чем есть у вас');
                        $("#no-money-error").css('display', 'block');
                    }
                    else if(data.state === 'incorrect-distributor-money')
                    {
                        $("#distributors-order-name").html(data.distributor_name);
                        $("#distributors-order-money").html(data.distributor_money+' сум');
                        $("#orders-final-price").html(data.items_sum+' сум');
                        $("#order-final-count").html(data.count_items);
                        $("#distributors-points").html(data.items_points);

                        $("#create-order").css('display', 'none');
                        $("#no-money-error").html('Вы пытаетесь снять с кошелька дистрибьютора больше денег, чем стоимость заказа');
                        $("#no-money-error").css('display', 'block');
                    }
                    else
                    {
                        alert('Произошла ошибка. Перезагрузите страницу и попробуйте ещё раз');
                    }

                }
            });
        }
        
        $(document).ready(function () {
            // Override defaults
            $.fn.stepy.defaults.legend = false;
            $.fn.stepy.defaults.transition = 'fade';
            $.fn.stepy.defaults.duration = 200;
            $.fn.stepy.defaults.backLabel = '<i class="mdi mdi-arrow-left-bold"></i> Назад';
            $.fn.stepy.defaults.nextLabel = 'Дальше <i class="mdi mdi-arrow-right-bold"></i>';


            $('#default-wizard').stepy();

            // Clickable titles
            $("#wizard-clickable").stepy({
                titleClick: true
            });

            $('#create-order').css('display', 'none');

            $("#create-order").click(function () {
                $(this).remove();
                create_order();
            });

            $("#wizard-callbacks").stepy({
                next: function(index) {
                    if(parseInt(index) === 3)
                    {
                        prepare_data();
                    }
                    else if(parseInt(index) === 2)
                    {
                        $('.button-next').css('display', 'none');
                    }
                },
                back: function(index) {

                },
                finish: function() {
                    return false;
                }
            });

            // Apply "Back" and "Next" button styling
            $('.stepy-navigator').find('.button-next').addClass('btn btn-primary waves-effect waves-light');
            $('.stepy-step').find('.button-back').addClass('btn btn-default waves-effect pull-left');

            $('.button-next').css('display', 'none');
            $('#distributors_name').keyup(function(){
                let query = $(this).val();
                if(query !== '' && query.length > 1)
                {
                    $.ajax({
                        url: "{{ route('admin_api_search_distributors') }}/{{$warehouses->id}}",
                        method: "POST",
                        data: {
                            name:query,
                            _token: '{{ csrf_token() }}'
                        },
                        success:function(data){
                            $('#distributors_list').fadeIn();
                            $('#distributors_list').html(data);

                            $('.distributors_name_li').click( function(){
                                $('#distributors_name').val($(this).attr('data-id'));
                                $('#distributors_wallet_search').attr('data-distributor-id', $(this).attr('data-id'));
                                $('#distributors_list').fadeOut();
                                $('.button-next').css('display', 'inline-block');
                            });
                        }
                    });
                }
                else
                {
                    $('#distributors_list').fadeOut();
                }
            });

            $('#items_search').keyup(function () {
                let val = $(this).val();
                if(val !== '' && val.length >= 2)
                {
                    $.ajax({
                        method : 'POST',
                        url    : '{{route('ajax_search_items', ['mode' => 'only_warehouses'])}}',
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
                                                   <span>(Код:${data.items[i]['code']}) ${data.items[i]['name']} | <b>На складе: <span class='text-danger'>${data.items[i]['quantity']}</span></b></span>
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
                                            <td>${data.item['points']}</td>
                                            <td>${data.item['quantity']}</td>
                                            <td>
                                                <input class='promotion-controller' id='promotion-input-${data.item['id']}' data-money='${data.item['price']}'
                                                data-id='${data.item['id']}' data-checked='0' data-point='${data.item['points']}' type="checkbox" name="promotion"
                                                />
                                            </td>
                                            <td id='promotion-price-${data.item['id']}' data-money='${data.item['price']}'>${data.item['price']}</td>
                                            <td><input id='added-items-count-${data.item['id']}' class='form-control change_count_added_item items_count' value="1"></td>
                                            <td><span class='btn btn-danger delete_added_items' id='remove_button_${data.item['id']}' style="cursor: pointer" data-id="${data.item['id']}" data-price="${data.item['price']}" data-points="${data.item['points']}">Убрать</span></td>
                                        </tr>`
                                $("#added-items-table").append(element);

                                $('.delete_added_items').off('click');
                                $('.delete_added_items').click(function () {
                                    let count  = parseInt($("#added-items-count-"+$(this).attr('data-id')).val());
                                    let price  = parseInt($(this).attr('data-price'))*count;
                                    let points = parseFloat($(this).attr('data-points'))*count;

                                    let money = $("#order_data_money");
                                    let points_block = $("#order_data_points");

                                    let checked = parseInt($("#promotion-input-"+$(this).attr('data-id')).attr('data-checked'));

                                    if(checked === 0)
                                    {
                                        money.html( parseInt(money.html())-parseInt(price) );
                                        points_block.html( parseFloat(points_block.html())-parseFloat(points) );
                                    }


                                    $(this).parent().parent().remove();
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
                                                let count  = parseInt($("#added-items-count-"+id).val());


                                                let money = $("#order_data_money");
                                                let points_block = $("#order_data_points");
                                                if(i === 0)
                                                {
                                                    money.html(price*count);
                                                    points_block.html(points*count);
                                                }
                                                else
                                                {
                                                    let checked = parseInt($("#promotion-input-"+id).attr('data-checked'));
                                                    if(checked === 0)
                                                    {
                                                        money.html(parseInt(money.html())+parseInt(price*count));
                                                        points_block.html(parseFloat(points_block.html())+parseFloat(points*count));
                                                    }
                                                }

                                                i++;
                                            });
                                        }
                                });

                                let money = $("#order_data_money");
                                let points = $("#order_data_points");
                                money.html(parseInt(money.html())+parseInt(data.item['price']));
                                points.html(parseFloat(points.html())+parseFloat(data.item['points']));

                                $('.button-next').css('display', 'inline-block');
                                $('.promotion-controller').off('click');
                                $('.promotion-controller').click(function () {
                                    let id = $(this).attr('data-id');
                                    let money = parseInt($(this).attr('data-money'));
                                    let count_items = parseInt($("#added-items-count-"+id).val());
                                    let point = parseFloat($(this).attr('data-point'));

                                    money = money*count_items;
                                    point = point*count_items;

                                    let money_block = $("#order_data_money");
                                    let points_block = $("#order_data_points");




                                    let td = $('#promotion-price-'+id);
                                    if($(this).is(':checked'))
                                    {
                                        $(this).attr('data-checked', 1);
                                        if(parseInt(td.attr('data-money')) === money)
                                        {
                                            td.html(`<input class='form-control' type='text' id='promotion-item-price-${id}' value='${money}' name='promotion-item-price-${id}'>`);
                                        }
                                        money_block.html(parseInt(money_block.html())-parseInt(money));
                                        points_block.html(parseFloat(points_block.html())-parseFloat(point));
                                    }
                                    else
                                    {
                                        $(this).attr('data-checked', 0);
                                        money_block.html(parseInt(money_block.html())+parseInt(money));
                                        points_block.html(parseFloat(points_block.html())+parseFloat(point));
                                        td.html(money)
                                    }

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