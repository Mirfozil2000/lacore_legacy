<div class="left side-menu">
    <div class="slimscroll-menu" id="remove-scroll">
        <!--- Sidemenu -->
        <div id="sidebar-menu">
            <!-- Left Menu Start -->
            <ul class="metismenu" id="side-menu">
                <li class="menu-title">Навигация</li>
                <li>
                    <a href="javascript: void(0);">
                        <i class="fi-air-play"></i> <span>Основное</span>
                    </a>
                    <ul class="nav-second-level" aria-expanded=false>
                        <li><a href="{{ route('dealer_distributors_page') }}">Мои дистрибьюторы</a></li>
                        <li><a href="{{ route('dealer_warehouse_page') }}">Мой склад</a></li>
                        <li><a href="{{ route('dealer_wallet_page') }}">Мой кошелек</a></li>
                    </ul>
                </li>
                <li>
                    <a href="javascript: void(0);"><i class="fi-target"></i> <span> Менеджмент </span> <span class="menu-arrow"></span></a>
                    <ul class="nav-second-level" aria-expanded="false">
                        <li><a href="{{ route('dealer_distributor_add_page') }}">Добавить дистрибьютора</a></li>
                    </ul>
                </li>

                <li>
                    <a href="javascript: void(0);"><i class="fi-box"></i> <span> Заказ товара </span> <span class="menu-arrow"></span></a>
                    <ul class="nav-second-level" aria-expanded="false">
                        <li><a href="{{ route('dealer_transaction_add_page') }}">Создать заказ</a></li>
                        <li><a href="{{ route('dealer_transaction_show_all_page') }}">Мои заказы</a></li>
                    </ul>
                </li>

                <li>
                    <a href="javascript: void(0);"><i class="fi-record"></i> <span> Продажи дистрибьюторам </span> <span class="menu-arrow"></span></a>
                    <ul class="nav-second-level" aria-expanded="false">
                        <li><a href="{{ route('dealer_orders_add_page') }}">Создать перевод</a></li>
                        <li><a href="{{ route('dealer_orders_show_all_page') }}">Все переводы</a></li>
                    </ul>
                </li>

                <li>
                    <a href="javascript: void(0);"><i class="fi-briefcase"></i> <span> Продукция </span> <span class="menu-arrow"></span></a>
                    <ul class="nav-second-level" aria-expanded="false">
                        <li><a href="{{ route('admin_items_page') }}">Вся продукция</a></li>
                    </ul>
                </li>

                <li>
                    <a href="javascript: void(0);"><i class="fi-bar-graph-2"></i><span> Отчеты </span> <span class="menu-arrow"></span></a>
                    <ul class="nav-second-level" aria-expanded="false">
                        <li><a href="{{ route('dealer_report_page') }}">Отчет Excel</a></li>
                    </ul>
                </li>
            </ul>
        </div>
        <!-- Sidebar -->
        <div class="clearfix"></div>
    </div>
    <!-- Sidebar -left -->
</div>