import { isModelRejected, isModelResolved } from "@lacore/transport";
import { createEffect } from "effector";

import {
  ErrorArgs,
  translateError,
  TranslationError,
} from "@/shared/translate/translateError";

import { CancelTwoOrdersData, OrderFilters } from "./store";
import { Order } from "./type";
import { orderApi } from "../api";

export const createOrderFx = createEffect(
  async (params: {
    decreaseAmountInCurrencyInWallet?: number;
    finalDeliveryPrice: number;
    deliveryTypeSlug: string;
    // sdekTariff: number;
    deliveryPrice: number;
    deliveryAdress: string;
    recepientSurname: string;
    recepientMiddlename: string;
    recepientName: string;
    recepientPhonenumber: string;
  }): Promise<Order> => {
    const [response] = await orderApi.createOrder(params);
    if (isModelResolved(response)) {
      return response?.data as Order;
    } else {
      if (isModelRejected(response)) {
        const error = response.error as ErrorArgs;
        throw new TranslationError(translateError(error));
      }
      throw new Error("Возникла неизвестная ошибка, перезагрузите страницу");
    }
  }
);

// export const orderIsPaidFx = createEffect(
//   async (args: { orderId: number; transactionId: string }) => {
//     const [response] = await orderApi.orderIsPaid(args);
//     if (isModelRejected(response)) {
//       const error = response.error as ErrorArgs;
//       console.log(response.error);
//       console.log(error);
//       // throw new TranslationError(translateError(error));
//     }
//     console.log(response);
//     throw Error("Возникла неизвестная ошибка, перезагрузите страницу");
//   }
// );

export const orderIsPaidFx = createEffect(
  async (args: { orderId: number; transactionId: string }) => {
    const [response] = await orderApi.orderIsPaid(args);
    if (isModelRejected(response)) {
      const error = response.error as ErrorArgs;
      console.log(error);
      throw new TranslationError(translateError(error)); // Возвращаем error если будет error
    }
    console.log(response);
    return response; // Возвращаем response если будет success
  }
);

export const getOrdersFx = createEffect(
  async (params: OrderFilters): Promise<{ orders: Order[]; total: number }> => {
    const [response] = await orderApi.getOrders(params);

    if (isModelResolved(response)) {
      const ordersResponse = response?.data?.orders as Order[];

      return {
        orders: (ordersResponse || []).map((orderResponse: Order) => ({
          ...orderResponse,
          orderStep: orderResponse.orderStep?.id
            ? orderResponse.orderStep
            : undefined,
        })),
        total: Number(response?.data?.total) || 0,
      };
    } else {
      if (isModelRejected(response)) {
        const error = response.error as ErrorArgs;
        throw new TranslationError(translateError(error));
      }
      throw new Error("Возникла неизвестная ошибка, перезагрузите страницу");
    }
  }
);

export const getOrderbyCodeFx = createEffect(
  async (code: number): Promise<Order> => {
    const [response] = await orderApi.loadOrderDetailsByCodeApi(code);

    if (isModelResolved(response)) {
      const dbResponse = response.data as Order;

      return dbResponse as Order;
    } else {
      if (isModelRejected(response)) {
        const error = response.error as ErrorArgs;
        throw new TranslationError(translateError(error));
      }
      throw new Error("Возникла неизвестная ошибка, перезагрузите страницу");
    }
  }
);
////////
export type ParamsForCancel = {
  orderId: number;
  orderUserId: number | null;
};

export const cancelOrderbyCodeFx = createEffect(
  async (params: ParamsForCancel): Promise<Order> => {
    const [response] = await orderApi.cancelOrderByCodeApi(params);

    if (isModelResolved(response)) {
      return response.data as Order;
    } else {
      if (isModelRejected(response)) {
        const error = response.error as ErrorArgs;
        throw new Error(JSON.stringify(error));
      }
      throw new Error("Возникла неизвестная ошибка, перезагрузите страницу");
    }
  }
);

export const cancelTwoOrdersFx = createEffect(
  async (params: CancelTwoOrdersData | null): Promise<Order> => {
    const [response] = await orderApi.cancelTwoOrders(params);

    if (isModelResolved(response)) {
      return response.data as Order;
    } else {
      if (isModelRejected(response)) {
        const error = response.error as ErrorArgs;
        throw Error(JSON.stringify(error));
      }
      throw new Error("Возникла неизвестная ошибка, перезагрузите страницу");
    }
  }
);
