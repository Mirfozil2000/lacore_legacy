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
                        <li><a href="{{ route('distributor_index_page') }}">Главная страница</a></li>
                        <li><a href="{{ route('distributors_setting_page') }}">Редактировать профиль</a></li>
                    </ul>
                </li>
                <li>
                    <a href="javascript: void(0);"><i class="fi-box"></i> <span> Мои покупки </span> <span class="menu-arrow"></span></a>
                    <ul class="nav-second-level" aria-expanded="false">
                        <li><a href="{{ route('distributor_purchases_page') }}">Все покупки</a></li>
                    </ul>
                </li>
                <li>
                    <a href="javascript: void(0);"><i class="fi-briefcase"></i> <span> Продукция </span> <span class="menu-arrow"></span></a>
                    <ul class="nav-second-level" aria-expanded="false">
                        <li><a href="{{ route('admin_items_page') }}">Вся продукция LaCore</a></li>
                    </ul>
                </li>
                <li>
                    <a href="javascript: void(0);"><i class="fi-alt"></i> <span> Звания и зарплаты</span> <span class="menu-arrow"></span></a>
                    <ul class="nav-second-level" aria-expanded="false">
                        <li><a href="{{ route('distributor_statistics_page') }}">Статистика</a></li>
                    </ul>
                </li>
            </ul>
        </div>
        <!-- Sidebar -->
        <div class="clearfix"></div>
    </div>
    <!-- Sidebar -left -->
</div>