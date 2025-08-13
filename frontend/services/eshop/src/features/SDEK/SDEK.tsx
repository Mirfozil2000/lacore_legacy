"use client";

import { FC, useCallback, useEffect, useRef } from "react";

import { setOrderData } from "@/entities/cart";
import { CurrencySlug } from "@/entities/currency";

import {
  defaultLocation,
  fromLocation,
  goods,
  servicePath,
  tariffs,
  yandexMapApiKey,
} from "./const";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    CDEKWidget: any;
  }
}

export const SDEK: FC = () => {
  const effectRan = useRef(false);
  const onChoose = useCallback(
    (
      _type: string,
      { delivery_sum, ...other }: { delivery_sum: number },
      address: Record<string, unknown>
    ) => {
      console.log(other);

      setOrderData({
        deliveryPrice: delivery_sum,
        deliveryAdress: address.city + ", " + address.address,
      });
    },
    []
  );

  useEffect(() => {
    if (effectRan.current === false) {
      new window.CDEKWidget({
        defaultLocation,
        currency: CurrencySlug.RUB,
        root: "map",
        apiKey: yandexMapApiKey,
        servicePath,
        debug: false,
        from: fromLocation,
        hideDeliveryOptions: {
          office: false,
          door: true,
        },
        goods,
        tariffs,
        onChoose,
      });
      return () => {
        effectRan.current = true;
      };
    }
  }, [onChoose]);

  return (
    <div
      id="map"
      className="w-full h-[280px] bPhone:h-[400px] border-2 border-primary rounded-[28px] overflow-hidden"
    />
  );
};
