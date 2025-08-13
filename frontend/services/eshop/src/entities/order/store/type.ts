import { CatalogSlug } from "../../catalog";
import { CurrencySlug } from "../../currency";
import { OrderStep } from "../../step";

export type OrderPageParams = {
  params: { orderId: string };
  searchParams: {
    successful_payment: string;
    order_paid: string;
    transaction_id: string;
  };
};

export enum OrderStatusSlug {
  NOT_PAID = "not_paid",
  PAID = "paid",
  IN_PROCESS_AT_WAREHOUSE = "in_process_at_warehouse",
  SENT_BY_SDEK = "sent_by_sdek",
  CANCELED = "canceled",
}

export const statusSlugTranslation = {
  [OrderStatusSlug.NOT_PAID]: "Ожидает оплаты",
  [OrderStatusSlug.PAID]: "Оплачен",
  [OrderStatusSlug.IN_PROCESS_AT_WAREHOUSE]: "В обработке",
  [OrderStatusSlug.SENT_BY_SDEK]: "В пути",
  [OrderStatusSlug.CANCELED]: "Отменен",
};

export type Order = {
  id: number;
  currencySlug: CurrencySlug;
  deliveryTypeSlug: string;
  deliveryPrice: number;
  deliveryAdress: string;
  recepientSurname: string;
  recepientMiddlename: string;
  recepientName: string;
  recepientPhonenumber: string;
  totalAmount?: number;
  orderItems?: OrderItem[];
  orderStep?: OrderStep;
  statusSlug: OrderStatusSlug;
  statusId: number;
  statusHistory?: {
    id: number;
    orderId: number;
    statusId: number;
    statusSlug: OrderStatusSlug;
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
    currencySlug: CurrencySlug;
    details: string;
    createdAt: Date;
  }[];
  createdAt: Date;
};

export type OrderItem = {
  currencySlug: CurrencySlug;
  quantity: number;
  itemId: number;
  distributorPrice: number;
  retailPrice: number;
  bonus: number;
  code: string;
  name: string;
  catalogSlug: CatalogSlug;
};
