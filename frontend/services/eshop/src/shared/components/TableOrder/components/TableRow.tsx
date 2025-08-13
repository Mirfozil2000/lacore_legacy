import { FC, useCallback, useMemo } from "react";

import { useRouter } from "next/navigation";

import { CurrencyTranslation } from "@/entities/currency";
import { Order } from "@/entities/order";
import { LINKS } from "@/entities/routing";
import { sumMask } from "@/shared/helpers/sumMask";
import { monthForOrders } from "@/widgets/Orders/const";

import { TypeOfOperation } from "../../TypeOfOperation";

export const TableRow: FC<{ orderDetails: Order }> = ({
  orderDetails,
}) => {
  const { push } = useRouter();

  const redirectToOrderDetails = useCallback(
    () => push(LINKS.PERSONAL + LINKS.ORDERS + "/" + orderDetails.id),
    [orderDetails.id, push]
  );

  const date = useMemo(() => {
    const created = new Date(orderDetails.createdAt);
    return `${created.getDate()} ${
      monthForOrders[created.getMonth()]
    }, ${created.getFullYear()}`;
  }, [orderDetails.createdAt]);

  return (
    <div
      onClick={redirectToOrderDetails}
      className="grid  grid-cols-[repeat(5,_minmax(0,_1fr))] min-w-[800px] border-2 border-primary rounded-[28px] px-3  min-h-[72px] box-border"
    >
      <div
        className={`cursor-pointer text-[16px] font-medium leading-[24px] flex items-center justify-center whitespace-normal first:col-span-2 px-6 break-all`}
      >
        Заказ № {orderDetails.id}
      </div>
      <div
        className={`cursor-pointer text-[16px] font-medium leading-[24px] flex items-center justify-center whitespace-normal first:col-span-2 px-6 break-all`}
      >
        {date}
      </div>
      <div
        className={`cursor-pointer text-[16px] font-medium leading-[24px] flex items-center justify-center whitespace-normal first:col-span-2 px-6 break-all`}
      >
        <TypeOfOperation type={orderDetails.statusSlug} key={orderDetails.id} />
      </div>
      <div
        className={`cursor-pointer text-[16px] font-medium leading-[24px] flex items-center justify-center whitespace-normal first:col-span-2 px-6 break-all`}
      >
        {orderDetails.totalAmount && sumMask(+orderDetails?.totalAmount)}
        {CurrencyTranslation[orderDetails.currencySlug]}
      </div>
    </div>
  );
};
