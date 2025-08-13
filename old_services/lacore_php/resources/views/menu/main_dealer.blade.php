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
                        <li><a href="{{ route('main_warehouse_dealer_page') }}">Дилеры</a></li>
                        <li><a href="{{ route('admin_warehouses_page') }}">Список Складов</a></li>
                        <li><a href="{{ route('main_warehouses_items_list_page') }}">Основной склад</a></li>
                    </ul>
                </li>
                <li>
                    <a href="javascript: void(0);"><i class="fi-target"></i> <span> Менеджмент </span> <span class="menu-arrow"></span></a>
                    <ul class="nav-second-level" aria-expanded="false">
                        <li><a href="{{ route('main_warehouses_added_items_page') }}">Добавить товары</a></li>
                        <li><a href="{{ route('admin_wallets_page') }}">Кошельки</a></li>
                    </ul>
                </li>

                <li>
                    <a href="javascript: void(0);"><i class="fi-box"></i> <span> Перевод товаров </span> <span class="menu-arrow"></span></a>
                    <ul class="nav-second-level" aria-expanded="false">
                        <li><a href="{{ route('main_warehouses_transaction_create_page') }}">Создать перевод</a></li>
                        <li><a href="{{ route('main_warehouses_transaction_show_page') }}">Все переводы</a></li>
                        <li><a href="{{ route('main_warehouses_transaction_active_show') }}">Активные запросы</a></li>
                        <li><a href="{{ route('main_warehouses_orders_all_page') }}">Управление транзакциями дистрибьюторов</a></li>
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
                        <li><a href="{{ route('admin_reports_warehouses_page') }}">Бонусы по ЯТТ</a></li>
                        <li><a href="{{ route('admin_reports_bonus_page') }}">Все бонусы</a></li>
                        <li><a href="{{ route('admin_reports_items_page') }}">Товары по ЯТТ</a></li>
                        <li><a href="{{ route('admin_report_all_items_page') }}">Все товары</a></li>
                    </ul>
                </li>

            </ul>
        </div>
        <!-- Sidebar -->
        <div class="clearfix"></div>
    </div>
    <!-- Sidebar -left -->
</div>