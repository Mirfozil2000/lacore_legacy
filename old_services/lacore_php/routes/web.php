<?php
use Illuminate\Support\Facades\Request;

Route::auth();
Route::get('logout', function() { Auth::logout(); return redirect()->route('login'); })->name('system_exit');
Route::get('profile/blocked', function() { return view('dealers.block'); })->name('block_user');


/*
 *    Тестовая Зона Роутеров
 */
Route::middleware(['admin'])->group(function() {
    Route::prefix('testing')->group(function()
    {
        Route::get('/', function ()
        {
            echo "<a href='".route('testing_change_qualification')."'>Сброс паролей Дистрибьюторам</a>";
        });
        Route::get('change_qualification', 'Development\TestingQualificationController@show')->name('testing_change_qualification'); #
    });
});


/*
 *    Конец Тестовой Зоны роутеров
 */


Route::middleware(['auth', 'web'])->group(function ()
{
    Route::get('/setting', 'Distributor\IndexController@settings')->name('distributors_setting_page');
    Route::post('/setting/change', 'Distributor\IndexController@change_data')->name('distributors_change_data_page');
    Route::get('/', function()
    {
        $user = Auth::user();
        switch ($user->roles_id)
        {
            case 1: return redirect()->route('admin_index_page'); break;
            case 2: return redirect()->route('distributor_index_page'); break;
            case 3: return redirect()->route('dealer_index_page'); break;
            case 4: return redirect()->route('main_warehouse_index_page'); break;
            case 5: return redirect()->route('dealer_plus_index_page'); break;
            default: return abort(404);
        }
    })->name('main_page_for_all');

   /*
    * Admin Pages
    */
    Route::middleware(['auth', 'admin'])->group(function ()
    {
        Route::prefix('admin')->group(function ()
        {
            Route::get('/', 'Admin\IndexController@show')->name('admin_index_page');
            /*
             * Расчет зарплат
             */
            Route::get('salary/show', 'Admin\SalaryController@show')->name('admin_salary_show_page');
            Route::get('salary/calculation', 'Admin\SalaryController@show_calculation')->name('admin_salary_calculation_page');
            /*
             * CRUD Warehouses
             * Создание склада, редактирование, удаление и восстановлнеие
             */
            Route::get('/warehouses/add', 'Admin\WarehouseController@add')->name('admin_warehouses_add_form_page');
            Route::post('/warehouses/add', 'Admin\WarehouseController@put')->name('admin_warehouses_add_post_page');
            Route::get('/warehouses/edit/{id}', 'Admin\WarehouseController@edit')->name('admin_warehouses_edit_form_page');
            Route::post('/warehouses/edit', 'Admin\WarehouseController@update')->name('admin_warehouses_edit_post_page');
            Route::get('/warehouses/delete/{id}', 'Admin\WarehouseController@delete')->name('admin_warehouses_delete_get_page');
            Route::get('/warehouses/restore/{id}', 'Admin\WarehouseController@restore')->name('admin_warehouses_restore_get_page');

            /*
             * CRUD Items
             * Создание товара, редактирование, удаление и восстановление
             */
            Route::get('/items/add', 'Admin\ItemController@add')->name('admin_items_add_form_page');
            Route::post('/items/add', 'Admin\ItemController@put')->name('admin_items_add_post_page');
            Route::get('/items/edit/{id}', 'Admin\ItemController@edit')->name('admin_items_edit_form_page');
            Route::post('/items/edit', 'Admin\ItemController@update')->name('admin_items_edit_post_page');
            Route::get('/items/delete/{id}', 'Admin\ItemController@delete')->name('admin_items_delete_get_page');
            Route::get('/items/restore/{id}', 'Admin\ItemController@restore')->name('admin_items_restore_get_page');

            /*
             * Management Users
             * Создание пользователя(любой роли), редактирование
             */
            Route::get('/users/add', 'Admin\UserController@add')->name('admin_users_add_page');
            Route::post('/users/add', 'Admin\UserController@put')->name('admin_users_add_post_page');
            Route::get('/users/edit/{id}', 'Admin\UserController@edit')->name('admin_users_edit_page');
            Route::post('/users/edit', 'Admin\UserController@update')->name('admin_users_edit_post_page');
            Route::get('/users/deactivate/{id}', 'Admin\UserController@deactivate')->name('admin_users_deactivate');

            /*
             * Страница со всеми дилерами
             * Все дистрибьюторы дилера (ID)
             */
            Route::get('/dealers', 'Admin\DealerController@show')->name('admin_dealers_page');
            Route::get('/dealers/children/{warehouse_id}', 'Admin\DealerController@show_distributors')->name('admin_dealers_distributors_page');

            /*
             * Страница со всеми дистрибьюторами
             * Все подписчики дистрибьютора (ID)
             */
            Route::get('/distributors/{id?}', 'Admin\DistributorController@show')->name('admin_distributors_page');
            Route::get('/distributors/children/{parent_id}', 'Admin\DistributorController@show_children')->name('admin_distributors_children_page');

            /*
             * История Титулов ДИСТРИБЬЮТОРОВ
             */
            Route::get('states_histories', 'Admin\StateHistory@show')->name('admin_states_histories_page');

            /*
             * Поиск дистрибьюторов по титулу
             */
            Route::get('/titles/distributors/{title_id?}', 'Admin\TitleDistributor@show')->name('admin_distributors_titles_page');


             /*
             * API Routes
             */
            Route::prefix('api')->group(function ()
            {
                /*
                 * Переносим заказ с текущего месяца на предыдущий
                 */
                Route::get('/transaction/move/{id}', 'Dealer\DistributorTransactionController@move_order')
                    ->name('admin_api_move_transaction');

                Route::get('detail/states_histories/{id}', 'Admin\TitleDistributor@detail_users_titles')->name('admin_api_detail_states_histories');
                Route::get('calculate/salary/{year_month?}', 'Admin\SalaryController@start_calculate')->name('admin_api_calculate_salary_post');
                /*
                 * DataTables показываем все зарплаты + детализация
                 */
                Route::get('salary/{mode?}/{year_month?}', 'Admin\SalaryController@salary_all')->name('admin_api_salary_all');
                Route::get('detail/salary/{year_month}', 'Admin\SalaryController@salary_detail')->name('admin_api_salary_detail');
                /*
                 * DataTables показываем удаленые товары
                 */
                Route::get('deleted/items', 'Admin\ItemController@deleted_items')->name('admin_api_deleted_items');
                /*
                 * DataTables показываем удаленые склады
                 */
                Route::get('deleted/warehouses', 'Admin\WarehouseController@deleted_warehouses')->name('admin_api_deleted_warehouses');
                /*
                 * DataTables по ДИСТРИБЬЮТОРАМ
                 *  - Все дистрибьюторы по ЗВАНИЮ, где звание передается ввиде ID
                 */
                Route::get('title/distributors/{title_id?}/{year_month?}', 'Admin\TitleDistributor@titles_distributors')->name('admin_api_title_distributors');

                /*
                 * Google charts
                 * - Выплаты в сеть
                 * - Самые продающие регионы по складам
                 */
                Route::get('index/line/states_histories', 'Admin\IndexController@line_states_histories')->name('admin_api_line_states_histories');
                Route::get('index/bar/warehouses', 'Admin\IndexController@pie_warehouses_regions')->name('admin_api_bar_warehouses');
            });

            /*
             * AJAX Routes
             */
            Route::prefix('ajax')->group(function ()
            {
                /*
                 * Для ассинхронной загрузки страницы. Ниже три математические операции
                 * - Все баллы пользователей за текущий месяц
                 * - Разница по баллам между текущим и предыдущим в процентном соотношении
                 * - Разница в прибыли компании между текущим и предыдущим месяцем в процентном соотношении
                 */
                Route::get('/distributors/personal_points', 'Ajax\DistributorController@personal_points')->name('ajax_distributors_personal_points');
                Route::get('/distributors/difference/personal_points', 'Ajax\DistributorController@difference_personal_points')->name('ajax_distributors_difference_personal_points');
                Route::get('/company/difference/amount', 'Ajax\CompanyController@difference_amount')->name('ajax_company_difference_amount');
            });
        });

    });

    /*
     * Зона для ДИСТРИБЬЮТОРОВ
     */
    Route::middleware(['auth', 'distributor'])->group(function ()
    {
        Route::prefix('distributor')->group(function ()
        {
            Route::get('/', 'Distributor\IndexController@show')->name('distributor_index_page');

            /*
           * Древовидное отображение пользователей (БЕЗ ID - начиная от верхушки всего дерева, C ID - от конкретного дистра)
           */
            Route::get('/tree_view/{start_id?}', 'Admin\TreeView@show')->name('admin_tree_view_page');
            /*
             * Первая линия дистрибьютора
             */
            Route::get('/first_line', 'Distributor\ChildrenController@show_children')->name('distributor_children_page');

            /*
             * Страница с покупками
             */
            Route::get('/purchases', 'Distributor\IndexController@purchases_show')->name('distributor_purchases_page');
            Route::get('/purchases/detail/{id}', 'Distributor\IndexController@purchases_detail')->name('distributor_purchases_detail_page');

            /*
             * Страница с зарплатами и статусами
             */
            Route::get('/statistics', 'Distributor\SalaryController@show')->name('distributor_statistics_page');

            /*
             * Страница с товарами
             */
            Route::get('/items', 'Admin\ItemController@show')->name('admin_items_page');

            Route::prefix('api')->group(function ()
            {
                /*
                 * Данные для отображения дерева - JSON массив
                 */
                Route::get('tree_view/{year_month?}', 'Admin\TreeView@data')->name('admin_api_tree_view');
                Route::get('tree_view/check/year_month/{year_month?}', 'Admin\TreeView@check_data')->name('admin_api_tree_view_check_year_month');
                Route::get('calculate/tree_view/{year_month?}', 'Admin\TreeView@calculate_structure_points')->name('admin_api_tree_view_calculate_now_year_month');

                /*
                * Перенес из АДМИНА в Дилеры
                */
                Route::get('orders/distributors/{id}', 'Admin\UserController@distributors_orders')->name('admin_api_distributors_orders');
                Route::get('orders/details/distributors/{id}', 'Admin\UserController@distributors_orders_details')->name('admin_api_distributors_orders_details');
                /*
                 * Detail distributors
                 */
                Route::get('detail/distributors/{id}', 'Admin\DistributorController@detail_distributors')->name('admin_api_detail_distributors');

                /*
                * Вывод всех товаров в системе
                */
                Route::get('items', 'Admin\ItemController@items')->name('admin_api_items');

                /*
                 * Статистика зарплат
                 */
                Route::get('statistics/salary', 'Distributor\SalaryController@salary')->name('distributor_api_salary_list');

                /*
                 * Транзакции
                 */
                Route::get('transactions', 'Distributor\IndexController@transactions')->name('distributor_api_transactions');
                Route::get('/orders/detail/{id}', 'Dealer\DistributorTransactionController@detail_order')->name('dealer_api_orders_detail');
                /*
                 * DataTables по ДИСТРИБЬЮТОРАМ
                 *  - Все дистрибьюторы, БЕЗ ID. С ID - только дети данного дистрибьютора (1-ая линия)
                 *  - Все АКТИВНЫЕ дистрибьюторы, БЕЗ ID. С ID - только активные дети данного дистрибьютора (1-ая линия)
                 */
                Route::get('distributors/{parent_id?}', 'Admin\DistributorController@distributors')->name('admin_api_distributors');
                Route::get('active/distributors/{parent_id?}', 'Admin\DistributorController@active_distributors')->name('admin_api_active_distributors');
            });
        });
    });

    /*
     * Зона для ДИЛЕРОВ
     */
    Route::middleware(['auth', 'dealer'])->group(function ()
    {
        Route::prefix('dealer')->group(function ()
        {
            /*
             * Главная страница дилера
             */
            Route::get('/', 'Dealer\IndexController@show')->name('dealer_index_page');

            /*
             * Дистрибьюторы дилера
             */
            Route::get('/distributors', 'Dealer\DistributorController@show')->name('dealer_distributors_page');

            /*
             * Склад дилера
             */
            Route::get('/warehouse', 'Dealer\WarehouseController@show')->name('dealer_warehouse_page');

            /*
             * Кошелёк
             */
            Route::get('/wallet', 'Dealer\WarehouseController@show_wallet')->name('dealer_wallet_page');

            /*
             * Создание дистрибьютора для дилера
             */
            Route::get('/distributor/add', 'Dealer\DistributorController@show_add_form')->name('dealer_distributor_add_page');
                Route::post('/distributor/add', 'Dealer\DistributorController@add')->name('dealer_distributor_add_post');

            /*
             * Страница с отчетами
             */
            Route::get('/reports', 'Dealer\ReportController@show')->name('dealer_report_page');
                Route::post('/reports/salary/', 'Dealer\ReportController@get_salary_report')->name('dealer_report_salary_excel');
                Route::post('/reports/items/', 'Dealer\ReportController@get_items_report')->name('dealer_report_items_excel');

            /*
             * Создание транзакции на перевод товара с основного склада дилеру
             * Просмотр и удаление транзакции
             * Все транзакции дилера
             * Только активные транзакции
             * Удаление транзакции
             */
            Route::get('transaction/add', 'Dealer\TransactionController@show_add_form')->name('dealer_transaction_add_page');
            Route::get('transaction/detail/{id}', 'Dealer\TransactionController@show_edit_form')->name('dealer_transaction_edit_page');
            Route::get('transaction/all', 'Dealer\TransactionController@show_all')->name('dealer_transaction_show_all_page');
            Route::get('transactions/delete/{id}', 'Dealer\TransactionController@delete_transaction')->name('dealer_transaction_delete');

            /*
             * Создание транзакции на продажу товара дистрибьютору
             * Просмотр всех транзакций дистрибьюторам
             * Детальный просмотр транзакции дистрибьютору
             */
            Route::get('order/add', 'Dealer\DistributorTransactionController@show_add_form')->name('dealer_orders_add_page');
            Route::get('order/all', 'Dealer\DistributorTransactionController@show_all')->name('dealer_orders_show_all_page');
            Route::get('order/detail/{id}', 'Dealer\DistributorTransactionController@show_detail_order')->name('dealer_orders_show_detail_page');
            Route::get('order/delete/{id}', 'Dealer\DistributorTransactionController@remove_order')->name('dealer_orders_delete');


            /*
             * Индивидуальная страница пользователя
             */
            Route::get('/users/show/{id}', 'Admin\UserController@show')->name('admin_user_page');

            /*****************************************************************************/
            /******************** Методы для ассинхронной загрузки данных ****************/
            Route::prefix('api')->group(function ()
            {



                /*
                 * Количество проданных товаров дистрибьюторам и количествро полученных товаров с основного склада
                 */
                Route::get('count/transactions', 'Dealer\IndexController@count_transactions')
                    ->name('dealer_api_count_transactions');
                /*
                 * Проданых товаров на сумы и купленых товаров у основного склада на сумму
                 */
                Route::get('money/transactions', 'Dealer\IndexController@money_transactions')
                    ->name('dealer_api_money_transactions');

                /*
                 * Склад дилера
                 */
                Route::get('list/items/{command?}', 'Dealer\WarehouseController@list_items')
                    ->name('dealer_api_list_items');

                /*
                 * Активные транзакции дилера
                 * Все транзакции дилера
                 * Детали транзакции
                 *
                 */
                Route::get('/transactions/active', 'Dealer\TransactionController@active_transactions')->name('dealer_api_transactions_active');
                Route::get('/transactions/all', 'Dealer\TransactionController@all_transactions')->name('dealer_api_transactions_all');
                Route::get('/transactions/detail/{id}', 'Dealer\TransactionController@detail_transaction')->name('dealer_api_transactions_detail');

                /*
                 * Все заказы дилера дистриюьюторам
                 */
                Route::get('/orders/all', 'Dealer\DistributorTransactionController@all_orders')->name('dealer_api_orders_all');


                /*
                 * Дистрибьюторы дилера
                 */
                Route::get('distributors/{parent_id?}', 'Dealer\DistributorController@distributors')
                    ->name('dealer_api_distributors');
                Route::get('active/distributors', 'Dealer\DistributorController@active_distributors')
                    ->name('dealer_api_active_distributors');
                Route::get('detail/distributors/{id}', 'Dealer\DistributorController@distributors_detail')
                    ->name('dealer_api_detail_distributors');

                /*
                 * Поиск дистрибьютора при добавлении
                 */
                Route::post('search/distributors/{mode?}', 'Admin\UserController@distributors')->name('admin_api_search_distributors');

                /*
                 * Списание товара со склада
                 */
                Route::post('item/remove', 'Dealer\WarehouseController@remove_items')->name('dealer_api_remove_item');

                /*
                 * История кошелька дилера
                 */
                Route::get('wallet/histories', 'Dealer\WarehouseController@wallet_histories')->name('dealer_api_wallet_histories');



                /*
                 * Проверяем данные для создания заказа
                 * Создаем заказ и начисляем баллы дистрибьютору
                 */
                Route::post('order/prepare_data', 'Dealer\DistributorTransactionController@prepare_data')
                    ->name('dealer_api_prepare_order_data');
                Route::post('order/create', 'Dealer\DistributorTransactionController@create_order')
                    ->name('dealer_api_create_order');
            });


            Route::prefix('ajax')->group(function()
            {
                /*
                 * Живой поиск по товарам
                 * - По названию/коду товара
                 * - По ID - достаем всю информацию по данному товару для отображения
                 */
                Route::post('search/item/{mode?}', 'Ajax\SearchController@search_items')
                    ->name('ajax_search_items');
                Route::post('search/by_id/item/{mode?}', 'Ajax\SearchController@search_item_by_id')
                    ->name('ajax_search_items_by_id');

                /*
                 * Добавляем заказ дилера в систему и регистрируем его
                 */
                Route::post('/transaction/add', 'Dealer\TransactionController@add')->name('dealer_ajax_transaction_add');
            });

        });
    });

    /*
     * Зона для ДИЛЕРОВ С РАСШИРЕННЫМИ ПОЛНОМОЧИЯМИ
     */
    Route::middleware(['auth', 'dealer_plus'])->group(function ()
    {
        Route::prefix('dealer_plus')->group(function () {
            Route::get('/', function() {return "HELLO";})->name('dealer_plus_index_page');
        });
    });

    /*
     * Зона для ОСНОВНОГО СКЛАДА
     */
    Route::middleware(['auth', 'main_warehouse'])->group(function ()
    {
        Route::prefix('main_warehouse')->group(function ()
        {
            /*
             * Main Warehouses Index Page
             */
            Route::get('/', 'MainWarehouse\IndexController@show')
                ->name('main_warehouse_index_page');
            /*
             * Warehouses list page
             */
            Route::get('/warehouses', 'Admin\WarehouseController@show')->name('admin_warehouses_page');
            Route::get('/warehouses/show/{id}', 'Admin\WarehouseController@single_warehouses')->name('admin_warehouses_single_page');

            /*
             * Main Warehouses Dealers page
             */
            Route::get('/dealers', 'Admin\DealerController@show')
                ->name('main_warehouse_dealer_page');
            /*
             * Main Warehouses items list page
             */
            Route::get('/list/items/{id?}', 'MainWarehouse\WarehouseController@show_items')
                ->name('main_warehouses_items_list_page');

            /*
             * Main warehouses Add items to wh
             */
            Route::get('/management/items', 'MainWarehouse\ManagementItemsController@show_added_items')
                ->name('main_warehouses_added_items_page');

            /*
             * Все заказы дилеров дистрибьюторам в систем
             */
            Route::get('orders/all', 'MainWarehouse\DistributorTransactionController@show_all')
                ->name('main_warehouses_orders_all_page');

            /*
            * Wallets Management
            */
            Route::get('wallets', 'Admin\WalletController@show')->name('admin_wallets_page');


            /*
            * Отчеты администратора
            */
            Route::get('/reports/warehouses', 'Admin\ReportWarehouseController@show')->name('admin_reports_warehouses_page');
            Route::post('/reports/warehouses/get_warehouses/{mode?}', 'Admin\ReportWarehouseController@get_warehouses_list')->name('admin_reports_warehouses_list');
            Route::get('/reports/excel/warehouses/{id}/{year_month}', 'Admin\ReportWarehouseController@get_salary_report')->name('admin_report_excel_warehouses');
            Route::get('/reports/bonus', 'Admin\ReportWarehouseController@show_bonus_all')->name('admin_reports_bonus_page');
            Route::post('/reports/excel/bonus/', 'Admin\ReportWarehouseController@get_all_salary_report')->name('admin_reports_bonus_all');

            Route::get('/reports/items', 'Admin\ReportItemController@show')->name('admin_reports_items_page');
            Route::get('/reports/excel/items/{id}/{year_month}', 'Admin\ReportItemController@get_item_report')->name('admin_report_excel_items');

            Route::get('/reports/all_items', 'Admin\ReportItemController@show_items_all')->name('admin_report_all_items_page');
            Route::post('/reports/excel/all_items', 'Admin\ReportItemController@get_all_items_report')->name('admin_report_excel_all_items');

            /*
             * Warehouses movements items
             * 1. Create order HTML
             *      1.1 Create order POST
             * 2. Update order HTML
             *      2.1 Update order POST
             * 3. Show all orders
             * 4. Show single order
             * 5. Active orders
             */
            Route::get('/transactions/create', 'MainWarehouse\TransactionController@show_create_form')->name('main_warehouses_transaction_create_page');
                Route::post('/transactions/create', 'MainWarehouse\TransactionController@create')->name('main_warehouses_transaction_create_post');
                Route::post('/transactions/confirm', 'MainWarehouse\TransactionController@confirm_transaction')->name('main_warehouses_transaction_confirm');
            Route::get('/transactions/show', 'MainWarehouse\TransactionController@show_all')->name('main_warehouses_transaction_show_page');
            Route::get('/transactions/show/{id}', 'MainWarehouse\TransactionController@show_single')->name('main_warehouses_transaction_single_show_page');
            Route::get('/transactions/active', 'MainWarehouse\TransactionController@show_active')->name('main_warehouses_transaction_active_show');

            Route::prefix('api')->group(function ()
            {
                /*
                 * Transaction all
                 */
                Route::get('transactions/{id?}', 'MainWarehouse\TransactionController@transactions_api')
                    ->name('main_warehouses_api_transactions');

                Route::get('transaction/active', 'MainWarehouse\TransactionController@active_transaction')
                    ->name('main_warehouses_api_active_transactions');

                Route::get('detail/transaction/{id}', 'MainWarehouse\TransactionController@transactions_api_detail')
                    ->name('main_warehouses_api_transaction_detail');

                /*
                 * Все заказы дилеров дистрибьюторам
                 * DataTables API
                 */
                Route::get('orders/all', 'MainWarehouse\DistributorTransactionController@orders_all')
                    ->name('main_warehouses_api_orders_all');
                Route::get('orders/detail/{id}', 'MainWarehouse\DistributorTransactionController@order_detail')
                    ->name('main_warehouses_api_orders_detail');

                /*
                 * Count sales items count (Dealers)
                 */
                Route::get('sales/count', 'MainWarehouse\IndexController@sales_statistics')
                    ->name('api_main_warehouse_sales_count');
                /*
                 * Money sales items count (Dealers)
                 */
                Route::get('sales/money', 'MainWarehouse\IndexController@sales_money_statistics')
                    ->name('api_main_warehouse_sales_money');
                /*
                 * List items Main Warehouses
                 */
                Route::get('list/items/{id?}', 'MainWarehouse\WarehouseController@list_items')
                    ->name('api_main_warehouses_list_items');

                /*
                 * Autocomplete
                 * Живой поиск дилеров и дистрибьюторов
                 */
                Route::post('search/dealers', 'Admin\WarehouseController@dealers')->name('admin_api_search_dealers');

                /*
                 * Wallet management operations
                 */
                Route::post('wallet/search/users_data', 'Admin\WalletController@user_data')
                    ->name('admin_api_wallet_search_users');
                Route::get('wallet/search/histories/{user_id?}', 'Admin\WalletController@wallet_histories')
                    ->name('admin_api_wallet_search_histories');
                Route::post('wallet/operation', 'Admin\WalletController@operation')
                    ->name('admin_api_wallet_money_operation');

                /*
                 * Main wh
                 */
                Route::get('dealers', 'Admin\DealerController@dealers')->name('admin_api_dealers');
                Route::get('dealers/{id}/distributors', 'Admin\DealerController@dealers_distributors')->name('admin_api_dealers_distributors');
                Route::get('detail/dealers/{id}', 'Admin\DealerController@detail_dealers')->name('admin_api_detail_dealers');



                Route::get('warehouses', 'Admin\WarehouseController@warehouses')->name('admin_api_warehouses');
                Route::get('detail/warehouses/{id}', 'Admin\WarehouseController@detail_warehouses')->name('admin_api_detail_warehouses');

                /*
                 * Distributors by warehouses
                 */
                Route::get('/warehouses/distributors/{mode}/{warehouses_id}', 'Admin\WarehouseController@distributors')->name('admin_api_warehouses_distributors');

            });

            /*
             * AJax Routes
             */
            Route::prefix('ajax')->group(function()
            {
                /*
                 * Items page statistics
                 */
                Route::get('items/from_main', 'Ajax\MovementItemController@from_main')->name('ajax_movement_from_main');
                Route::get('items/to_distributors', 'Ajax\MovementItemController@to_distributors')->name('ajax_movement_to_distributors');
                Route::get('items/money/from_main', 'Ajax\MovementItemController@money_from_main')->name('ajax_movement_money_from_main');
                /*
                 * Added items to main warehouse
                 */
                Route::post('warehouse/add_items', 'MainWarehouse\WarehouseController@add_items')
                    ->name('ajax_warehouse_add_items');
                /*
                 * Remove items from main warehouses
                 */
                Route::post('warehouse/remove_items', 'MainWarehouse\WarehouseController@remove_items')
                    ->name('ajax_warehouse_remove_items');
            });
        });
    });
});
