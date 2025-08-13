import { Services } from "@lacore/transport";

import { clientApi } from "@/entities/api";

import { CancelTwoOrdersData, OrderFilters } from "./store";
import { getRegion } from "../region";

export interface CreateOrder {
  // userId: number;
  // regionId: number;
  decreaseAmountInCurrencyInWallet?: number;
  finalDeliveryPrice: number;
  deliveryTypeSlug: string;
  // sdekTariff: number;
  deliveryPrice: number;
  // countedDeliveryPrice: number;
  deliveryAdress: string;
  // card payment data
  recepientSurname: string;
  recepientMiddlename: string;
  recepientName: string;
  recepientPhonenumber: string;
}

export type ParamsForCancel = {
  orderId: number;
  orderUserId: number | null;
};

class OrderApi {
  constructor(private transport: typeof clientApi) {}

  createOrder(data: CreateOrder) {
    const model = [
      {
        name: "create-order",
        params: {
          data: {
            regionId: getRegion(),
            ...data,
            deliveryPrice: data.finalDeliveryPrice,
            // countedDeliveryPrice: data.final
            recepientPhonenumber: data.recepientPhonenumber
              .replaceAll("+", "")
              .replaceAll("(", "")
              .replaceAll(")", "")
              .replaceAll("-", "")
              .replaceAll(" ", ""),
          },
          service: Services.ESHOP,
        },
      },
    ];
    return this.transport.request(model);
  }

  orderIsPaid(args: { orderId: number; transactionId: string }) {
    const model = [
      {
        name: "change-order-status-to-paid",
        params: {
          data: { regionId: getRegion(), ...args },
          service: Services.ESHOP,
        },
      },
    ];
    return this.transport.request(model);
  }

  getOrders(filters: OrderFilters) {
    const model = [
      {
        name: "find-orders-by-filters",
        params: {
          data: { regionId: getRegion(), ...filters },
          service: Services.ESHOP,
        },
      },
    ];
    return this.transport.request(model);
  }

  loadOrderDetailsByCodeApi(orderId: number) {
    const model = [
      {
        name: "find-order-by-id",
        params: {
          data: { orderId, regionId: getRegion() },
          service: Services.ESHOP,
        },
      },
    ];
    return this.transport.request(model);
  }

  cancelOrderByCodeApi(params: ParamsForCancel) {
    const model = [
      {
        name: "cancel-order",
        params: {
          data: {
            orderId: params.orderId,
            regionId: getRegion(),
            orderUserId: params.orderUserId,
          },
          service: Services.ESHOP,
        },
      },
    ];
    return this.transport.request(model);
  }

  cancelTwoOrders(params: CancelTwoOrdersData | null) {
    const model = [
      {
        name: "approve-cancel-two-orders",
        params: {
          data: { regionId: getRegion(), ...params },
          service: Services.ESHOP,
        },
      },
    ];
    return this.transport.request(model);
  }
}

export const orderApi = new OrderApi(clientApi);
