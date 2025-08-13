import {
  ItemPersonalPointsVO,
  ItemPricesVO,
  StepsPricesVO,
} from "@core/domain/values-object";

import { ItemDbRecordFullType } from "../item/item.mapper-types";
import { StepItemsGroup } from "@core/domain/entity";

export type OrderDbRecordFullType = {
  id?: number;
  user_id: number;
  region_id: number;
  currency_id: number;
  delivery_type_slug: string;
  delivery_price: number;
  delivery_adress: string;
  recepient_surname: string;
  recepient_middlename: string;
  recepient_name: string;
  recepient_phonenumber: string;
  total_amount?: number;
  created_at?: Date;
  year_month: number;
  OrderItems?: {
    id?: number;
    order_id?: number;
    item_id: number;
    currency_id: number;
    quantity: number;
    distributor_price: number;
    retail_price: number;
    bonus: number;
    Item?: ItemDbRecordFullType;
  }[];
  OrderStep?: {
    id: number;
    order_id: number;
    step_id: number;
    currency_id: number;
    distributor_price: number;
    retail_price: number;
    Step?: {
      id: number;
      code: string;
      bonus_price: number;
      step: number;
    };
    OrderStepItemsByGroups?: {
      id: number;
      order_step_id: number;
      item_id: number;
      group_id: number;
      Item?: ItemDbRecordFullType;
    }[];
  }[];
  OrderStatuses?: {
    id?: number;
    order_id?: number;
    status_id: number;
    created_at: Date;
    Status: { slug: string; id: number };
  }[];
  OrdersWalletHistory?: {
    id: number;
    wallet_history_id: number;
    order_id: number;
    WalletHistory?: {
      id: number;
      wallet_id: number;
      operation_id: number;
      currency_id: number;
      fiat_points_rate: number;
      points_amount: number;
      fiat_amount: number;
      year_month: number;
      details: string;
      created_at: Date;
      Currency: { id: number; slug: string };
      Operation: { id: number; slug: string };
    };
  }[];
  transaction_id?: string;
};

export type CreateOrderfields = {
  userId: number;
  regionId: number;
  cartId: number;
  cartRegionId: number;
  cartItems?: {
    quantity: any;
    id: number;
    prices: ItemPricesVO[];
    personalPoints: ItemPersonalPointsVO[];
  }[];
  cartStep?: {
    id: number;
    bonusPrice: number;
    stepsItems: StepItemsGroup[];
    prices: StepsPricesVO[];
  };
  decreaseAmountInCurrencyInWallet?: number;
  deliveryTypeSlug: string;
  deliveryPrice: number;
  deliveryAdress: string;
  recepientSurname: string;
  recepientMiddlename: string;
  recepientName: string;
  recepientPhonenumber: string;
};

export type CreateOrderFieldsResponse = {
  orderDbObject: {
    id: number;
    user_id: number;
    region_id: number;
    delivery_type_slug: string;
    delivery_price: number;
    delivery_adress: string;
    recepient_surname: string;
    recepient_middlename: string;
    recepient_name: string;
    recepient_phonenumber: string;
    total_amount?: number;
  };
  orderItems?: {
    quantity: any;
    item_id: number;
    distributor_price: number;
    retail_price: number;
    currency_id: number;
    bonus: number;
  }[];
  orderStep?: {
    step_id: number;
    stepsItems?: StepItemsGroup[];
    distributor_price: number;
    retail_price: number;
    currency_id: number;
  };
};

export type ApproveCodes = {
  id: number;
  user_id: number;
  order_without_step_id: number;
  order_with_step_id: number;
  code: string;
  is_used: boolean;
  created_at: Date;
  updated_at: Date;
};
