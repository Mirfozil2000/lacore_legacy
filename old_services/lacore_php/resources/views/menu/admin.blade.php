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
                        <li><a href="{{ route('admin_index_page') }}">Главная страница</a></li>
                        <li><a href="{{ route('admin_distributors_page') }}">Дистрибьюторы</a></li>
                        <li><a href="{{ route('admin_dealers_page') }}">Дилеры</a></li>
                        <li><a href="{{ route('admin_warehouses_page') }}">Список Складов</a></li>
                        <li><a href="{{ route('admin_tree_view_page') }}">Дерево</a></li>
                        <li><a href="{{ route('main_warehouses_items_list_page') }}">Основной склад</a></li>
                    </ul>
                </li>
                <li>
                    <a href="javascript: void(0);"><i class="fi-target"></i> <span> Менеджмент </span> <span class="menu-arrow"></span></a>
                    <ul class="nav-second-level" aria-expanded="false">
                        <li><a href="{{ route('admin_users_add_page') }}">Создание пользователей</a></li>
                        <li><a href="{{ route('admin_warehouses_add_form_page') }}">Создание Склада(ЯТТ)</a></li>
                        <li><a href="{{ route('admin_distributors_titles_page') }}">Титулы и дистрибьюторы</a></li>
                        <li><a href="{{ route('admin_wallets_page') }}">Кошельки</a></li>
                    </ul>
                </li>

                <li>
                    <a href="javascript: void(0);"><i class="fi-box"></i> <span> Перевод товаров </span> <span class="menu-arrow"></span></a>
                    <ul class="nav-second-level" aria-expanded="false">
                        <li><a href="{{ route('main_warehouses_transaction_show_page') }}">Все переводы</a></li>
                        <li><a href="{{ route('main_warehouses_orders_all_page') }}">Управление транзакциями дистрибьюторов</a></li>
                    </ul>
                </li>

                <li>
                    <a href="javascript: void(0);"><i class="fi-briefcase"></i> <span> Продукция </span> <span class="menu-arrow"></span></a>
                    <ul class="nav-second-level" aria-expanded="false">
                        <li><a href="{{ route('admin_items_page') }}">Вся продукция</a></li>
                        <li><a href="{{ route('admin_items_add_form_page') }}">Добавление товара</a></li>
                    </ul>
                </li>

                <li>
                    <a href="javascript: void(0);"><i class="fi-bar-graph-2"></i><span> Статистика </span> <span class="menu-arrow"></span></a>
                    <ul class="nav-second-level" aria-expanded="false">
                        <li><a href="{{ route('admin_states_histories_page') }}">Титулы пользователей</a></li>
                        {{--<li><a href="chart-morris.html">По пользователям</a></li>--}}
                        {{--<li><a href="chart-google.html">По баллам</a></li>--}}
                        {{--<li><a href="chart-echart.html">По ролям</a></li>--}}
                        {{--<li><a href="chart-chartist.html">Общая статистика</a></li>--}}
                        {{--<li><a href="chart-chartjs.html">Отчеты</a></li>--}}
                    </ul>
                </li>

                <li>
                    <a href="javascript: void(0);"><i class="fi-alt"></i> <span> Зарплаты</span> <span class="menu-arrow"></span></a>
                    <ul class="nav-second-level" aria-expanded="false">
                        <li><a href="{{ route('admin_salary_calculation_page') }}">Расчет зарплаты</a></li>
                        <li><a href="{{ route('admin_salary_show_page') }}">Просмотр выплат</a></li>
                    </ul>
                </li>

                <li>
                    <a href="javascript: void(0);"><i class="fi-book"></i><span> Отчеты </span> <span class="menu-arrow"></span></a>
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