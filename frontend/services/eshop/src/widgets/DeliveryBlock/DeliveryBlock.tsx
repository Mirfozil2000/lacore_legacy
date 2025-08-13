"use client";
import { FC, useState } from "react";

import { Label, RadioGroup, RadioGroupItem } from "@lacore/components";

import { CartFormForOrder, SDEK } from "@/features";
import { cn } from "@/shared/utils";

import { CDEK } from "./img";

enum DELIVERY_VARIANTS {
  SDEK_DELIVERY = "sdek",
  // POSTRF = "post_rf",
}

export const DeliveryBlock: FC = () => {
  const [deliveryVariant, setDeliveryVariant] = useState(
    DELIVERY_VARIANTS.SDEK_DELIVERY
  );
  const handleRadioChange = (value: DELIVERY_VARIANTS) =>
    setDeliveryVariant(value);

  return (
    <div className="w-auto rounded-[28px]">
      <div className="bg-white h-full w-full flex flex-col gap-[24px] rounded-[28px]">
        <div className="flex flex-col gap-[12px]">
          <div>
            <h2 className="text-[30px] font-semibold max-bPhone:text-[20px] max-sTablet:text-[24px] mb-[12px]">
              Способы доставки
            </h2>
            <div>
              <RadioGroup
                onValueChange={handleRadioChange}
                defaultValue={DELIVERY_VARIANTS.SDEK_DELIVERY}
              >
                {/* <Label
                  className={cn(
                    "flex items-center justify-between px-[16px] h-[80px] bPhone:h-[80px] w-full border-2 border-primary rounded-[28px]",
                    deliveryVariant === DELIVERY_VARIANTS.POSTRF
                      ? "bg-primary border-tertiary"
                      : "bg-white border-primary"
                  )}
                  htmlFor={DELIVERY_VARIANTS.POSTRF}
                >
                  <div className="flex gap-[16px]">
                    <RadioGroupItem
                      value={DELIVERY_VARIANTS.POSTRF}
                      id={DELIVERY_VARIANTS.POSTRF}
                    />
                    <p> Почта России</p>
                  </div>
                  <PostRussia />
                </Label> */}
                <Label
                  className={cn(
                    "flex items-center justify-between px-[16px] h-[80px] bPhone:h-[80px] w-full border-2  rounded-[28px]",
                    deliveryVariant === DELIVERY_VARIANTS.SDEK_DELIVERY
                      ? "bg-primary border-tertiary"
                      : "bg-white border-primary"
                  )}
                  htmlFor={DELIVERY_VARIANTS.SDEK_DELIVERY}
                >
                  <div className="flex gap-[16px]">
                    <RadioGroupItem
                      value={DELIVERY_VARIANTS.SDEK_DELIVERY}
                      id={DELIVERY_VARIANTS.SDEK_DELIVERY}
                    />
                    <p> СДЭК</p>
                  </div>
                  <CDEK />
                </Label>
              </RadioGroup>
            </div>
          </div>
          <SDEK />
          <h2 className="text-[30px] font-semibold max-bPhone:text-[20px] max-sTablet:text-[24px]">
            Получатель заказа
          </h2>
          <div className="flex gap-[12px] flex-col">
            <CartFormForOrder />
          </div>
        </div>
      </div>
    </div>
  );
};
