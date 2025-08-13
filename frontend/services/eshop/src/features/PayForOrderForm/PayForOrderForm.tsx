"use client";

import { FC, useMemo } from "react";

import sha1 from "crypto-js/sha1";
import { useUnit } from "effector-react";
import { encode } from "js-base64";

import { config } from "@/entities/config";
import { Order } from "@/entities/order";
import { $user } from "@/entities/user";
import { OperationTypes } from "@/widgets/WalletOperations/store";

function getSignature(formData: Record<string, string | number>) {
  const values = Object.keys(formData)
    .filter((key) => key !== "signature")
    .filter((key) => String(formData[key]) != "")
    .sort()
    .map((key) => `${key}=${encode(String(formData[key]))}`)
    .join("&");
  const testSecretKey = process.env.MODULBANK_SECRET_KEY || "";
  return sha1(testSecretKey + sha1(testSecretKey + values)).toString();
}
type Data = {
  merchant: string;
  amount: string;
  order_id: string;
  description: string;
  success_url: string;
  unix_timestamp: number;
  testing: string;
  client_phone: string;
  client_email: string;
  salt: string;
  receipt_items?: string;
  callback_url: string;
};

export const PayForOrderForm: FC<{
  order: Order | null;
  link: string;
}> = ({ order, link }) => {
  const user = useUnit($user);

  const url = useMemo(() => {
    const newUrl = new URL(link, config.urls.eshop.front);
    newUrl.searchParams.set("successful_payment", "true");
    newUrl.searchParams.set("order_paid", String(order?.id));

    return newUrl.href;
  }, [link, order?.id]);

  const body = useMemo(() => {
    const data: Data = {
      merchant: process.env.MODULBANK_MERCHANT || "",
      amount: String(order?.totalAmount),
      order_id: String(order?.id) + 1234,
      description: "Оплата заказа #" + order?.id,
      success_url: url,
      unix_timestamp: Math.floor(Date.now() / 1000),
      testing: "1",
      callback_url: config.urls.eshop.backend + "/handler",
      client_phone: String(order?.recepientPhonenumber),
      client_email: String(user?.email),
      salt: crypto.randomUUID(),
    };
    let salePerItem = 0;
    const itemsCount = order?.orderItems?.reduce(
      (acc, item) => acc + item.quantity,
      order?.orderStep ? 1 : 0
    );
    if (
      order?.orderWalletHistory &&
      order?.orderWalletHistory?.[0]?.operationSlug === OperationTypes.CREDIT &&
      order?.orderWalletHistory?.[0]?.fiatAmount > 0
    ) {
      salePerItem =
        order?.orderWalletHistory?.[0]?.fiatAmount / (itemsCount || 1);
    }

    const arr = order?.orderItems?.map((item) => {
      const sale = order?.orderWalletHistory?.[0]?.fiatAmount;
      const saleByItem = salePerItem * item.quantity;

      if (sale && saleByItem) {
        return {
          name: `${item.name} (${item.code}) (в стоимость включена часть персональной скидки, ${saleByItem} из ${sale} руб.)`,
          payment_method: "full_prepayment",
          payment_object: "commodity",
          price: item.distributorPrice,
          discount_sum: saleByItem,
          quantity: item.quantity,
          sno: "osn",
          vat: "vat20",
        };
      } else {
        return {
          name: `${item.name} (${item.code})`,
          payment_method: "full_prepayment",
          payment_object: "commodity",
          price: item.distributorPrice,
          quantity: item.quantity,
          sno: "osn",
          vat: "vat20",
        };
      }
    });

    if (order?.deliveryPrice)
      arr?.push({
        name: "Доставка",
        payment_method: "full_prepayment",
        payment_object: "commodity",
        price: order?.deliveryPrice,
        discount_sum: 0,
        quantity: 1,
        sno: "osn",
        vat: "vat20",
      });
    if (order?.orderStep) {
      arr?.push({
        name: "Шаг" + order?.orderStep.code || "1",
        payment_method: "full_prepayment",
        payment_object: "commodity",
        price: order?.orderStep.distributorPrice,
        quantity: 1,
        sno: "osn",
        vat: "vat20",
      });
    }

    data.receipt_items = JSON.stringify(arr);

    return Object.entries({ ...data, signature: getSignature(data) });
  }, [order, url, user?.email]);

  return (
    <form
      id="payForOrderFormId"
      method="post"
      action="https://pay.modulbank.ru/pay"
      className="ml-auto w-max"
    >
      {body?.map(([key, value]) => (
        <input type="hidden" key={key} name={key} value={value} />
      ))}
    </form>
  );
};
