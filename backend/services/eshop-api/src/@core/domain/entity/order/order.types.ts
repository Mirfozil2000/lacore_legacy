import {
  CurrencyVO,
  OrderItemVO,
  OrderStepVO,
  RegionVO,
} from "@core/domain/values-object";
import { OrderStatusVO } from "@core/domain/values-object/order-status/order-status.vo";
import { WalletHistoryVO } from "@core/domain/values-object/wallet-history/wallet-history.vo";

export interface OrderEntityProps {
  id?: number;
  userId: number;
  region: RegionVO;
  currency: CurrencyVO;
  deliveryTypeSlug: string;
  deliveryPrice: number;
  deliveryAdress: string;
  recepientSurname: string;
  recepientMiddlename: string;
  recepientName: string;
  recepientPhonenumber: string;
  totalAmount?: number;
  yearMonth: number;
  orderStatusId: number;
  orderStatusSlug: string;
  orderItems?: OrderItemVO[];
  orderStep?: OrderStepVO;
  orderStatusHistory?: OrderStatusVO[];
  orderWalletHistory?: WalletHistoryVO[];
  createdAt: Date;
  transactionId?: string;
}
export interface OrderResponse {
  id?: number;
  userId: number;
  transactionId: string;
  currencySlug: string;
  deliveryTypeSlug: string;
  deliveryPrice: number;
  deliveryAdress: string;
  recepientSurname: string;
  recepientMiddlename: string;
  recepientName: string;
  recepientPhonenumber: string;
  totalAmount?: number;
  orderItems?: {
    quantity: number;
    itemId: number;
    distributorPrice: number;
    retailPrice: number;
    currencySlug: string;
    bonus: number;
  }[];
  orderStep?: {
    id: number;
    step: number;
    code: string;
    distributorPrice: number;
    retailPrice: number;
    currencySlug: string;
    items: {
      itemGroupId: string;
      item: {
        id: number;
        code: string;
        name: string;
        catalogSlug: string;
      };
    }[];
  };
  statusSlug: string;
  statusId: number;
  statusHistory?: {
    id: number;
    orderId: number;
    statusId: number;
    statusSlug: string;
    createdAt: Date;
  }[];
  orderWalletHistory?: {
    id: number;
    walletId: number;
    operationSlug: string;
    pointsAmount: number;
    fiatAmount: number;
    fiatPointsRate: number;
    currencyId: number;
    currencySlug: string;
    details: string;
    createdAt: Date;
  }[];
  createdAt: Date;
}
