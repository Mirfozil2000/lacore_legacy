<!doctype html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport"
          content="width=device-width, user-scalable=no, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Ваш склад заблокирован</title>
    <link href="{{ asset('plugins/datatables/dataTables.bootstrap4.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/datatables/buttons.bootstrap4.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('plugins/datatables/responsive.bootstrap4.min.css') }}" rel="stylesheet" type="text/css" />
    <link rel="shortcut icon" href="{{ asset('assets/images/favicon.ico') }}">
    <link href="{{ asset('assets/css/bootstrap.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/icons.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/metismenu.min.css') }}" rel="stylesheet" type="text/css" />
    <link href="{{ asset('assets/css/style.css') }}" rel="stylesheet" type="text/css" />
    <style>
        html, body {
            padding:0; margin:0;
            background: linear-gradient(to left, #4489e4, #5691c8);
        }
        .message
        {

            padding:30px;
            font-size: 2.6em;
            margin:100px;
            font-weight: 600;
            color:white;
            margin-bottom: 10px;
        }

        .smile
        {
            padding-left:60px;
            font-size: 2em;
        }
    </style>
</head>
<body>
    <div class="message">
        Ваш склад временно отключен <span class="smile">:(</span>
    </div>
    <div class="message" style="font-size: 1.3em !important; margin-top: 0">
        *Обратитесь в головной офис LaCore для выяснения ситуации
    </div>
    <div class="message" style="font-size: 1.3em !important; margin-top: 0">
        <form action="{{ route('logout') }}" method="post">
            {{ csrf_field() }}
            <button class="btn btn-success" style="cursor: pointer; background-color: #00bcd4 !important; border-color: #00bcd4 !important;">Выйти</button>
        </form>
    </div>
</body>
</html>