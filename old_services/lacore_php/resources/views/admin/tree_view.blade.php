@extends('layouts.app')

@section('css_include')
    <link rel="shortcut icon" href="{{ asset('assets/images/favicon.ico') }}">
    <link href="{{ asset('plugins/jstree/style.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/c3/c3.min.css') }}" rel="stylesheet" type="text/css"  />
    <link href="{{ asset('assets/css/bootstrap.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/icons.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/metismenu.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/style.css') }}" rel="stylesheet" type="text/css" />

    <style>
        .distributor_title
        {
            font-size: 1.1em; font-weight: bold;
        }

        .active_dt
        {
            color:#f44336;
        }
    </style>
@endsection


@section('content_include')
<div class="row">
    <div class="col-lg-12 col-md-12">
        <div class="card-box">
            <h4 class="text-dark header-title m-t-0 m-b-30">Дерево пользователей системы LaCore</h4>
            <div class="panel-body d-flex row">
                <div class="col-4">
                    <select class="form-control" name="year_month" id="year_month_data">
                        @foreach(YearMonth::dates_range(1000, 0, 0) as $year_month)
                            <option value="{{ $year_month }}">{{ mb_substr($year_month, 0, 4).'-'.mb_substr($year_month, 4) }}</option>
                        @endforeach
                    </select>
                </div>
                <div class="col-4 d-flex">
                    <button class="btn btn-danger" style="cursor: pointer" id="get_tree">Получить</button>
                </div>

                <div class="col-lg-12 mt-5" id="ajaxTree_body">
                    <div id="ajaxTree"></div>
                </div>
            </div>

        </div>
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
    <script src="{{ asset('plugins/waypoints/jquery.waypoints.min.js') }}"></script>
    <script src="{{ asset('plugins/counterup/jquery.counterup.min.js') }}"></script>
    <script type="text/javascript" src="{{ asset('plugins/d3/d3.min.js') }}"></script>
    <script type="text/javascript" src="{{ asset('plugins/c3/c3.min.js') }}"></script>
    <script src="{{ asset('plugins/echart/echarts-all.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.core.js') }}"></script>
    <script src="{{ asset('assets/js/jquery.app.js') }}"></script>

    <!-- Tree view js -->
    <script src="{{ asset('plugins/jstree/jstree.min.js') }}"></script>
    {{--<script src="//cdnjs.cloudflare.com/ajax/libs/jquery/1.11.1/jquery.min.js"></script>--}}
    {{--<link rel="stylesheet" href="//cdnjs.cloudflare.com/ajax/libs/jstree/3.0.9/themes/default/style.min.css" />--}}
    {{--<script src="//cdnjs.cloudflare.com/ajax/libs/jstree/3.0.9/jstree.min.js"></script>--}}
    <script>
        // Ajax
        $(document).ready(function () {
           register_tree();
        });

        function register_tree() {
            $("#get_tree").click(function ()
            {
                let year_month = $("#year_month_data").val();
                $.ajax({
                    method: "GET",
                    url: '{{ route('admin_api_tree_view_check_year_month') }}/'+year_month,
                    success: function (data) {
                        let result = JSON.parse(data);

                        if(result.state === 'success')
                        {
                            draw_tree(year_month);
                        }
                        else if(result.state === 'need-update')
                        {
                            update_user_structure(year_month)
                        }
                        else if(result.state === 'error')
                        {
                            alert(result.message);
                        }
                    },
                });

            });
        }

        function update_user_structure(year_month)
        {
            $("#get_tree").html("Идет подсчет баллов за этот месяц. Это может занять 10-30 секунд. Пожалуйста подождите");
            $("#get_tree").off('click');
            $.ajax({method: "GET", timeout:190000, url: "{{ route('admin_api_tree_view_calculate_now_year_month') }}/"+year_month, success: function (result) { alert("Данные обновлены"); $("#get_tree").html("Найти"); $("#get_tree").on('click'); register_tree() },});
            //setTimeout(() => {  }, 60000);
        }

        function draw_tree(year_month)
        {
            let body_tree = $("#ajaxTree_body");
            body_tree.html(' <div id="ajaxTree"></div>');
            $('#ajaxTree').jstree({
                'core' : {
                    'data' : {
                        "url" : "{{ route('admin_api_tree_view') }}/"+year_month,
                        "data" : function (node) {
                            return { "id" : node.id, 'start_id' : '{{ $start_id }}' };
                        }
                    }
                },
                "types" : {
                    'default' : {
                        'icon' : 'fa fa-user'
                    },
                    'file' : {
                        'icon' : 'fa fa-file'
                    }
                },
            });
        }
    </script>

@endsection