import { ReactNode } from "react";

import { CardIcon, QRIcon } from "@lacore/components";

export enum PaymentMethods {
  "CARD" = "card",
  "SBP" = "sbp",
}

export type PaymentOption = {
  title: string;
  value: string;
  svg: ReactNode;
  className: string;
};

export const paymentMethods: PaymentOption[] = [
  {
    title: "Банковская карта",
    value: PaymentMethods.CARD,
    svg: <CardIcon />,
    className: "my-3",
  },
  {
    title: "Система быстрых платежей",
    value: PaymentMethods.SBP,
    svg: <QRIcon />,
    className: "mb-6",
  },
];
