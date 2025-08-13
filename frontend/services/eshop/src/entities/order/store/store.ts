import { createEvent, createStore } from "effector";
import { debounce } from "patronum/debounce";

import { Order } from "./type";

export type OrderFilters = {
  offset?: number;
  limit?: number;
  fromDate?: number;
  toDate?: number;
};

export type CancelTwoOrdersData = {
  orderWithOutStepId: number;
  orderWithStepId: number;
  approveCodeId: number;
  approveCode: string;
};

export const $createdOrder = createStore<Order | null>(null);
export const $orderCreatingIsLoading = createStore(true);

export const createOrder = createEvent();
export const debouncesCreateOrder = debounce({
  source: createOrder,
  timeout: 100,
});

export const $orders = createStore<Order[] | null>(null);
export const $ordersAreLoading = createStore<boolean>(false);
export const $totalOrders = createStore<number>(0);

export const $orderOperationsPagination = createStore({
  offset: 0,
  operationsPerPage: 10,
});

export const orderIsPaid = createEvent<{
  orderId: number;
  transactionId: string;
}>();

export const orderIsPaidDebounced = debounce({
  source: orderIsPaid,
  timeout: 200,
});

export const changeOrderOffset = createEvent<number>();

export const loadOrders = createEvent<unknown>();

export const loadOrdersDebounced = debounce({
  source: loadOrders,
  timeout: 100,
});

/////////

export const loadOrderDetailsByCode = createEvent<number>();
export const loadOrderDetailsByCodeDebounced = debounce({
  source: loadOrderDetailsByCode,
  timeout: 300,
});

export const $orderDetails = createStore<Order | null>(null);
export const clearOrderDetails = createEvent();
$orderDetails.on(clearOrderDetails, () => null);

export const $isLoadingOrderDetail = createStore(false);

//////////
export const cancelOrder = createEvent<{
  orderId: number;
  orderUserId: number | null;
}>();

export const $isLoadingCancelOrder = createStore<boolean>(false);

export const $cancelTwoOrdersModalVisible = createStore<boolean>(false);
export const dontCancel = createEvent();
$cancelTwoOrdersModalVisible.on(dontCancel, () => false);
export const $cancelTwoOrdersData = createStore<CancelTwoOrdersData | null>(
  null
);

export const cancelTwoOrders = createEvent();

//////
