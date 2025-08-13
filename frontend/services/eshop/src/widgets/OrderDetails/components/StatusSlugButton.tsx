"use client;";

import { FC } from "react";

import { Button } from "@lacore/components";
import { useUnit } from "effector-react";

import { $orderDetails, OrderStatusSlug, cancelOrder } from "@/entities/order";
import { LINKS } from "@/entities/routing";
import { $user } from "@/entities/user";
import { PayForOrderForm } from "@/features";

export const StatusSlugButton: FC = () => {
  const [orderDetails, user] = useUnit([$orderDetails, $user]);
  if (orderDetails?.statusSlug === OrderStatusSlug.NOT_PAID) {
    return (
      <>
        <PayForOrderForm
          order={orderDetails}
          link={LINKS.PERSONAL + LINKS.ORDERS + `/${orderDetails.id}`}
        />
        <div className="flex justify-between">
          <Button type="submit" form="payForOrderFormId" className="w-max">
            Оплатить заказ
          </Button>
          <Button
            className="w-max"
            onClick={() =>
              cancelOrder({
                orderId: orderDetails.id,
                orderUserId: user?.id || null,
              })
            }
          >
            Отменить
          </Button>
        </div>
      </>
    );
  } else if (orderDetails?.statusSlug === OrderStatusSlug.PAID) {
    return (
      <>
        <Button
          className="w-max"
          onClick={() =>
            cancelOrder({
              orderId: orderDetails.id,
              orderUserId: user?.id || null,
            })
          }
        >
          Отменить
        </Button>
      </>
    );
  }
};
