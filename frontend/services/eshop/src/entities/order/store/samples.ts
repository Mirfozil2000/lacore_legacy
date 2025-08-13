import { sample } from "effector";

import { $orderData, clearCart, clearCartDataForOrder } from "@/entities/cart";
import { $month, $year, applyFillters, clearDate } from "@/features";
import {
  CreateNotificationProps,
  createNotification,
} from "@/features/Notification/stores";
import { translateError } from "@/shared/translate";

import {
  cancelOrderbyCodeFx,
  cancelTwoOrdersFx,
  createOrderFx,
  getOrderbyCodeFx,
  getOrdersFx,
  orderIsPaidFx,
} from "./effects";
import {
  $isLoadingOrderDetail,
  $createdOrder,
  $orderDetails,
  $orderCreatingIsLoading,
  $orderOperationsPagination,
  $orders,
  $totalOrders,
  cancelOrder,
  changeOrderOffset,
  debouncesCreateOrder,
  loadOrders,
  $isLoadingCancelOrder,
  loadOrderDetailsByCodeDebounced,
  loadOrdersDebounced,
  orderIsPaidDebounced,
  $ordersAreLoading,
  $cancelTwoOrdersModalVisible,
  $cancelTwoOrdersData,
  cancelTwoOrders,
} from "./store";

sample({
  clock: debouncesCreateOrder,
  source: $orderData,
  target: createOrderFx,
});

sample({
  clock: createOrderFx.pending,
  fn: () => true,
  target: $orderCreatingIsLoading,
});

sample({
  clock: createOrderFx.finally,
  fn: () => false,
  target: $orderCreatingIsLoading,
});

sample({
  clock: createOrderFx.doneData,
  target: $createdOrder,
});

sample({
  clock: createOrderFx.doneData,
  target: [clearCart, clearCartDataForOrder],
});

sample({
  clock: createOrderFx.failData,
  fn: (error) => 
     ({
      message: error.message,
      type: "error",
      skipIfExist: true,
    } as CreateNotificationProps
   ),
  target: createNotification,
});

////////////////

sample({
  clock: orderIsPaidDebounced,
  target: orderIsPaidFx,
});

sample({
  clock: orderIsPaidFx.doneData,
  fn: () =>
    ({
      message: "Заказ успешно оплачен",
      type: "success",
      skipIfExist: true,
    }) as CreateNotificationProps,
  target: createNotification,
});

sample({
  clock: orderIsPaidFx.failData,
  fn: (error) =>
    ({
      message: error.message,
      type: "error",  
      skipIfExist: true,
    }) as CreateNotificationProps,
  target: createNotification,
});

//////////

sample({
  clock: [changeOrderOffset, applyFillters, clearDate],
  target: loadOrders,
});

sample({
  clock: changeOrderOffset,
  fn: (offset: number) => ({
    offset: offset,
    operationsPerPage: 10,
  }),
  target: $orderOperationsPagination,
});

sample({
  clock: loadOrdersDebounced,
  source: [$orderOperationsPagination, $month, $year],
  fn: (props, loadOrdersArg) => {
    const isWithOutFilters = loadOrdersArg === "without_filters";

    const orderOperationsPagination: {
      offset: number;
      operationsPerPage: number;
    } = props[0] as {
      offset: number;
      operationsPerPage: number;
    };
    const month = props[1] as string;
    const year = props[2] as string;

    if (isWithOutFilters) {
      return {
        fromDate: undefined,
        toDate: undefined,
        ...orderOperationsPagination,
        limit: orderOperationsPagination.operationsPerPage,
      };
    }
    return {
      fromDate: Number(year + (month.length === 1 ? "0" + month : month)),
      toDate: Number(year + (month.length === 1 ? "0" + month : month)),
      ...orderOperationsPagination,
      limit: orderOperationsPagination.operationsPerPage,
    };
  },
  target: getOrdersFx,
});

sample({
  clock: getOrdersFx.pending,
  fn: () => true,
  target: $ordersAreLoading,
});

sample({
  clock: getOrdersFx.doneData,
  fn: (res) => res.orders,
  target: $orders,
});

sample({
  clock: getOrdersFx.doneData,
  fn: (res) => res.total,
  target: $totalOrders,
});

sample({
  clock: getOrdersFx.finally,
  fn: () => false,
  target: $ordersAreLoading,
});

sample({
  clock: getOrdersFx.failData,
  fn: (error) =>
    ({
      message: error.message,
      type: "error",
      skipIfExist: true,
    }) as CreateNotificationProps,
  target: createNotification,
});
///////////

sample({
  clock: loadOrderDetailsByCodeDebounced,
  target: getOrderbyCodeFx,
});

sample({
  clock: getOrderbyCodeFx.pending,
  fn: () => true,
  target: $isLoadingOrderDetail,
});

sample({
  clock: [getOrderbyCodeFx.doneData, cancelOrderbyCodeFx.doneData],
  target: $orderDetails,
});

sample({
  clock: getOrderbyCodeFx.failData,
  fn: (error) =>
    ({
      message: error.message,
      type: "error",
      skipIfExist: true,
    }) as CreateNotificationProps,
  target: createNotification,
});

sample({
  clock: getOrderbyCodeFx.finally,
  fn: () => false,
  target: $isLoadingOrderDetail,
});

/////////
sample({
  clock: cancelOrder,
  target: cancelOrderbyCodeFx,
});

sample({
  clock: cancelOrderbyCodeFx.pending,
  fn: () => true,
  target: $isLoadingCancelOrder,
});

sample({
  clock: cancelOrderbyCodeFx.done,
  fn: () =>
    ({
      message: "Заказ успешно отменен",
      type: "success",
      skipIfExist: true,
    }) as CreateNotificationProps,
  target: createNotification,
});

sample({
  clock: cancelOrderbyCodeFx.finally,
  fn: () => false,
  target: $isLoadingCancelOrder,
});

//

sample({
  clock: cancelOrderbyCodeFx.failData,
  fn: (error) => {
    const parsed = JSON.parse(error.message);
    return parsed.message === "cannot_cancel_order_will_affect_bought_step";
  },
  target: $cancelTwoOrdersModalVisible,
});

sample({
  clock: cancelOrderbyCodeFx.failData,
  fn: (error) => {
    const parsed = JSON.parse(error.message);
    if (parsed.message === "cannot_cancel_order_will_affect_bought_step")
      return parsed.details;
    return null;
  },
  target: $cancelTwoOrdersData,
});

sample({
  clock: cancelOrderbyCodeFx.failData,
  filter: (error: Error) => error.message !== 'cannot_cancel_order_will_affect_bought_step',
  fn: (error: Error) => ({
    message: translateError(JSON.parse(error.message)),
    type: "error",
    skipIfExist: true,
  } as CreateNotificationProps),
  target: createNotification,
});

sample({
  clock: cancelTwoOrders,
  source: $cancelTwoOrdersData,
  target: cancelTwoOrdersFx,
});

sample({
  clock: cancelTwoOrdersFx.pending,
  fn: () => true,
  target: $isLoadingOrderDetail,
});

sample({
  clock: cancelTwoOrdersFx.doneData,
  target: $orderDetails,
});

sample({
  clock: cancelTwoOrdersFx.fail,
  fn: ({ error }) =>
    ({
      message: error.message,
      type: "error",
      skipIfExist: true,
    }) as CreateNotificationProps,
  target: createNotification,
});

sample({
  clock: cancelTwoOrdersFx.finally,
  fn: () => false,
  target: $isLoadingOrderDetail,
});
