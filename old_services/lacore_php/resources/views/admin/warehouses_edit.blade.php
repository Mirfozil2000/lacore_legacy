@extends('layouts.app')

@section('css_include')
    <link href="{{ asset('plugins/bootstrap-tagsinput/css/bootstrap-tagsinput.css') }}" rel="stylesheet" />
    <link href="{{ asset('plugins/bootstrap-select/css/bootstrap-select.min.css') }}" rel="stylesheet" />
    <link href="{{ asset('plugins/select2/css/select2.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/bootstrap-touchspin/css/jquery.bootstrap-touchspin.min.css') }}" rel="stylesheet" />
    <link rel="stylesheet" href="{{ asset('plugins/switchery/switchery.min.css') }}">
    <link rel="shortcut icon" href="{{ asset('assets/images/favicon.ico') }}">
    <link href="{{ asset('assets/css/bootstrap.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/icons.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/metismenu.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/style.css') }}" rel="stylesheet" type="text/css" />

    <style>
        .ajax_search_list
        {
            list-style: none;
            margin:0;
            padding: 0;
            background: #f1f1f1;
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
    </style>
@endsection


@section('content_include')
    <div class="row">
        <div class="col-12">
            <div class="card-box">
                <h4 class="m-t-0 header-title"><b>Изменение склада "{{ $warehouse->name }}" в системе</b></h4>
                <p class="text-muted m-b-30 font-14">
                    Название склада должно быть уникальным! Владельцем склада вы можете назначить только пользователя дилера
                </p>
                @if(Session::has('status'))
                <h5 class="mt-4" style="color: @if(Session::get('status') == 'success') green @else red @endif">
                    {{ Session::get('message') }}
                </h5>
                @endif

                @if($errors->any())
                    @foreach ($errors->all() as $error)
                        <h5 class="mt-2" style="color: @if(Session::get('status') == 'success') green @else red @endif">
                            - {{ $error }}
                        </h5>
                    @endforeach
                    <p class="mt-1">
                        Склад(ЯТТ) не изменен в базе данных, исправьте ошибки выше
                    </p>
                @endif
                <div class="row">
                    <div class="col-12">
                        <div class="p-20">
                            <form class="form-horizontal" role="form" method="post" action="{{ route('admin_warehouses_edit_post_page') }}">
                                <input type="hidden" value="{{ $warehouse->id }}" name="warehouses_id">
                                <div class="form-group row">
                                    <label class="col-2 col-form-label">Название склада</label>
                                    <div class="col-10">
                                        <input type="text" value="{{ $warehouse->name }}" name="name" required class="form-control" placeholder="Введите название">
                                    </div>
                                </div>
                                <div class="form-group row">
                                    <label class="col-2 col-form-label" for="example-email">Активен ли склад</label>
                                    <div class="col-10">
                                        <input type="checkbox" @if($warehouse->is_active) checked @endif name="is_active" data-plugin="switchery" data-color="#039cfd"/>
                                    </div>
                                </div>

                                @if(count($warehouse->user_dealer) == 0)
                                <div class="form-group row">
                                    <label class="col-2 col-form-label">Добавить дилера на склад (можно пропустить)</label>
                                    <div class="col-6">
                                        <input type="text"  name="dealers_id[]" id="dealers_name"
                                               class="form-control">
                                        <div id="dealers_list">
                                        </div>
                                    </div>
                                    <div class="col-4">
                                        <div class="btn btn-danger" id="add_new_dealer" style="cursor: pointer">Добавить ещё</div>
                                    </div>
                                </div>
                                <div  id="added_dealers">

                                </div>
                                @elseif(count($warehouse->user_dealer) == 1)
                                <div class="form-group row">
                                    <label class="col-2 col-form-label">Добавить дилера на склад (можно пропустить)</label>
                                    <div class="col-6">
                                        <input type="text" value="{{$warehouse->user_dealer[0]->user->id}}" name="dealers_id[]" id="dealers_name"
                                               class="form-control">
                                        <div id="dealers_list">
                                        </div>
                                    </div>
                                    <div class="col-4">
                                        <div class="btn btn-danger" id="add_new_dealer" style="cursor: pointer">Добавить ещё</div>
                                    </div>
                                </div>
                                <div  id="added_dealers">

                                </div>
                                @else
                                    <div class="form-group row">
                                        <label class="col-2 col-form-label">Добавить дилера на склад (можно пропустить)</label>
                                        <div class="col-6">
                                            <input type="text" value="{{$warehouse->user_dealer[0]->user->id}}" name="dealers_id[]" id="dealers_name"
                                                   class="form-control">
                                            <div id="dealers_list">
                                            </div>
                                        </div>
                                        <div class="col-4">
                                            <div class="btn btn-danger" id="add_new_dealer" style="cursor: pointer">Добавить ещё</div>
                                        </div>
                                    </div>
                                    <div  id="added_dealers">
                                        @foreach($warehouse->user_dealer as $i=>$dealer)
                                            @if($i == 0)
                                                @continue
                                            @endif
                                            <div class="form-group row">
                                                <div class="col-2"></div>
                                                <div class="col-6">
                                                    <input type="text" value="{{$dealer->user->id}}" name="dealers_id[]" id="dealers_name_{{$i}}"
                                                           class="form-control">
                                                    <div id="dealers_list_{{$i}}">
                                                    </div>
                                                </div>
                                                <div class="col-4">
                                                    <div class="btn btn-danger remove_input_dealer" style="cursor: pointer">Удалить</div>
                                                </div>
                                            </div>
                                        @endforeach
                                    </div>
                                @endif

                                <div class="form-group row">
                                    <label class="col-2 col-form-label">Выберите регион</label>
                                    <div class="col-10">
                                        <select class="form-control" name="regions_id">
                                            @foreach($regions as $region)
                                                <option @if($warehouse->regions_id == $region->id) selected @endif value="{{ $region->id }}">{{ $region->name }}</option>
                                            @endforeach
                                        </select>
                                    </div>
                                </div>
                                {{ csrf_field() }}
                                <div class="form-group row mt-5 justify-content-between">
                                    <span class="input-group-btn">
                                        <button class="btn waves-effect waves-light btn-primary">Изменить склад</button>
                                    </span>

                                    @if(count($warehouse->user_dealer) == 0)
                                    <span class="input-group-btn">
                                        <a href="{{ route('admin_warehouses_delete_get_page', ['id' => $warehouse->id]) }}" class="btn waves-effect waves-light btn-danger">Удалить склад из базы</a>
                                    </span>
                                    @else
                                     <span class="d-flex">
                                        <p>Удалить данный склад нельзя, так как к нему привязан дилер</p>
                                     </span>
                                    @endif
                                </div>
                            </form>
                        </div>
                    </div>

                </div>
                <!-- end row -->

            </div> <!-- end card-box -->
        </div><!-- end col -->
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


    <script src="{{ asset('plugins/switchery/switchery.min.js') }}"></script>
    <script src="{{ asset('plugins/bootstrap-tagsinput/js/bootstrap-tagsinput.min.js') }}"></script>
    <script src="{{ asset('plugins/select2/js/select2.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-select/js/bootstrap-select.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-filestyle/js/bootstrap-filestyle.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-touchspin/js/jquery.bootstrap-touchspin.min.js') }}" type="text/javascript"></script>
    <script src="{{ asset('plugins/bootstrap-maxlength/bootstrap-maxlength.min.js') }}" type="text/javascript"></script>
    <script type="text/javascript" src="{{ asset('assets/pages/jquery.form-advanced.init.js') }}"></script>


    <script src="{{ asset('assets/js/jquery.core.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.app.js') }}"></script>


    <script>
        $(function () {
            $('#dealers_name').keyup(function(){
                let query = $(this).val();
                if(query != '')
                {
                    $.ajax({
                        url:"{{ route('admin_api_search_dealers') }}",
                        method:"POST",
                        data:{name:query, _token: '{{ csrf_token() }}'},
                        success:function(data){
                            $('#dealers_list').fadeIn();
                            $('#dealers_list').html(data);

                            $('.dealers_name_li').click( function(){

                                $('#dealers_name').val($(this).attr('data-id'));
                                $('#dealers_list').fadeOut();
                            });
                        }
                    });
                }
                else
                    $('#dealers_list').fadeOut();
            });

            let dealers_count = parseInt('{{count($warehouse->user_dealer)}}');
            @if(count($warehouse->user_dealer) > 1)
                  @foreach($warehouse->user_dealer as $i=>$dealer)
                        @if($i == 0)
                            @continue
                        @endif
                        $('#dealers_name_{{$i}}').keyup(function(){
                            let query = $(this).val();
                            if(query !== '')
                            {
                                $.ajax({
                                    url:"{{ route('admin_api_search_dealers') }}",
                                    method:"POST",
                                    data:{name:query, _token: '{{ csrf_token() }}'},
                                    success:function(data){
                                        $('#dealers_list_{{$i}}').fadeIn();
                                        $('#dealers_list_{{$i}}').html(data);

                                        $('.dealers_name_li').click( function(){

                                            $('#dealers_name_{{$i}}').val($(this).attr('data-id'));
                                            $('#dealers_list_{{$i}}').fadeOut();
                                        });
                                    }
                                });
                            }
                            else
                                $('#dealers_list_{{$i}}').fadeOut();
                        });

                        $('.remove_input_dealer').click(function () {
                            $(this).parent().parent().remove();
                        })
                  @endforeach
            @endif
            $('#add_new_dealer').click(function () {
                let block = $('#added_dealers');
                dealers_count++;
                let html = `
                        <div class="form-group row">
                            <div class="col-2"></div>
                            <div class="col-6">
                                <input type="text" name="dealers_id[]" id="dealers_name_${dealers_count}"
                                       class="form-control">
                                <div id="dealers_list_${dealers_count}">
                                </div>
                            </div>
                            <div class="col-4">
                                <div class="btn btn-danger remove_input_dealer" style="cursor: pointer">Удалить</div>
                            </div>
                        </div>
                `;

                block.append(html);


                $('#dealers_name_'+dealers_count).keyup(function(){
                    let query = $(this).val();
                    if(query != '')
                    {
                        $.ajax({
                            url:"{{ route('admin_api_search_dealers') }}",
                            method:"POST",
                            data:{name:query, _token: '{{ csrf_token() }}'},
                            success:function(data){
                                $('#dealers_list_'+dealers_count).fadeIn();
                                $('#dealers_list_'+dealers_count).html(data);

                                $('.dealers_name_li').click( function(){

                                    $('#dealers_name_'+dealers_count).val($(this).attr('data-id'));
                                    $('#dealers_list_'+dealers_count).fadeOut();
                                });
                            }
                        });
                    }
                    else
                        $('#dealers_list_'+dealers_count).fadeOut();
                });

                $('.remove_input_dealer').click(function () {
                    $(this).parent().parent().remove();
                })
            });


        });
    </script>
@endsection