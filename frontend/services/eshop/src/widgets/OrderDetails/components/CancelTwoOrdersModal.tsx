import { FC, useCallback } from "react";

import { Button, CrossIcon } from "@lacore/components";
import { useUnit } from "effector-react";
import Link from "next/link";

import {
  $cancelTwoOrdersData,
  $cancelTwoOrdersModalVisible,
  cancelTwoOrders,
  dontCancel,
} from "@/entities/order";
import { LINKS } from "@/entities/routing";

const baseLink = LINKS.PERSONAL + LINKS.ORDERS + "/";

export const CancelTwoOrdersModal: FC = () => {
  const [cancelTwoOrdersModalVisible, cancelTwoOrdersData] = useUnit([
    $cancelTwoOrdersModalVisible,
    $cancelTwoOrdersData,
  ]);
  const approve = useCallback(() => {
    cancelTwoOrders();
    dontCancel();
  }, []);
  const leave = useCallback(() => {
    dontCancel();
  }, []);

  if (!cancelTwoOrdersModalVisible) return <></>;

  return (
    <div className="w-full fixed h-full bg-[#372d28b3] z-[9] opacity-1 top-0 left-0">
      <div
        className="w-full fixed h-full z-[10] opacity-0 top-0 left-0"
        onClick={leave}
      />
      <div className=" p-[20px] max-h-[70vh] max-w-[1000px] w-[90vw] bTablet:w-[40vw] flex flex-col justify-center rounded-[14px]  gap-4 absolute bg-white z-[15] translate-x-[-50%] translate-y-[-50%] left-[50%]  top-[50%]">
        <div className="flex justify-end">
          <Button size="icon" variant="ghost" onClick={leave}>
            <CrossIcon />
          </Button>
        </div>
        <p className="text-center text-l font-semibold mb-[6px] max-bTablet:text-base">
          Внимание! Отмена этого шага повлияет на ваше выполнение стартовой
          программы (шагов), а также на уже купленный шаг.
          <br />
          Чтобы отменить этот заказ, придется отменить и заказ с шагом
          <br />
          Вы подтверждаете отмену заказов
          <Link
            className="m-0 mx-1 underline cursor-pointer w-max"
            href={baseLink + cancelTwoOrdersData?.orderWithStepId}
            onClick={leave}
          >
            {cancelTwoOrdersData?.orderWithStepId}
          </Link>
          и
          <Link
            className="m-0 ml-1 underline cursor-pointer w-max"
            href={baseLink + cancelTwoOrdersData?.orderWithOutStepId}
            onClick={leave}
          >
            {cancelTwoOrdersData?.orderWithOutStepId}
          </Link>
          ?
          <br />
        </p>
        <div className="flex justify-between">
          <Button variant={"ghost"} onClick={leave}>
            Оставить заказы
          </Button>
          <Button onClick={approve}>Отменить заказы</Button>
        </div>
      </div>
    </div>
  );
};
