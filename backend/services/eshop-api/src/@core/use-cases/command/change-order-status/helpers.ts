import * as sha1 from "crypto-js/sha1";
import { encode } from "js-base64";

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

const apiLink = "https://pay.modulbank.ru/api/v1/transaction/";

export function checkIfBankTransactionIsCompleteLink(transaction_id: string) {
  const data = {
    merchant: process.env.MODULBANK_MERCHANT || "",
    transaction_id,
    testing: "1",
    unix_timestamp: String(Math.floor(Date.now() / 1000)),
  };

  const queries = { ...data, signature: getSignature(data) };

  return (
    apiLink +
    "?" +
    Object.entries(queries)
      .map(([key, val]) => key + "=" + val)
      .join("&")
  );
}

export type BankErrorResponse = { message: string; status: string };

export type BankSuccessResponse = {
  status: string; // "ok";
  transaction: {
    amount: string; // "1000.00";
    auth_code: string; // "201471";
    auth_number: string; // "2164586974";
    client_email: string; // "user@example.ru";
    client_phone: string; // "";
    completed_datetime: string; // "2019-11-05 11:20:59";
    created_datetime: string; // "2019-11-05 11:20:51";
    currency: string; // "RUB";
    custom_order_id: string; // "";
    description: string; // "Оплата заказа №7";
    message: string; // "";
    meta: string; // "";
    mps_error_code: null;
    order_id: string; // "83e78010-163d-49a0-87e0-276d2f9e23bb";
    original_amount: string; // "1000.00";
    pan_mask: string; // "558462******6488";
    payment_method: string; // "card";
    refunds: [];
    rrn: string; // "002164586974";
    state: string; // "COMPLETE";
    testing: 0;
    transaction_id: string; // "saJ0G2qS0A3tLI5d1CHWr4";
    updated_datetime: string; // "2019-11-05 11:20:59";
  };
};
