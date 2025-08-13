import { FC } from "react";

import {
  AccordionContent,
  AccordionTrigger,
  Accordion,
  AccordionItem,
} from "@lacore/components";
import Image from "next/image";

import { getItemImageUrl } from "@/entities/items";
import {  } from "@/entities/order";
import { StepItemGroupOrderAndCart } from "@/entities/step";

export const AccordionListForStep: FC<{ stepitems: StepItemGroupOrderAndCart[] }> = ({
  stepitems,
}) => (
  
  <Accordion
    type="single"
    collapsible
    className="mbPhone:w-full flex gap-2 mbPhone:max-w-[300px]"
  >
    <AccordionItem className="border-b-0" value="item-1">
      <AccordionTrigger className="">Список товаров</AccordionTrigger>
      <AccordionContent className="border-t-2 border-tertiary mb-3">
        {stepitems?.map(({ item, itemGroupId }) => {
          const img = getItemImageUrl(item?.code, "small");
          return (
            <div
              key={itemGroupId}
              className="flex items-center border-b-2 border-tertiary mb-3  px-3 py-2"
            >
              <Image
                width={100}
                height={100}
                src={img}
                alt={item?.code}
                quality={100}
                className="w-[50px] h-[50px] bPhone:w-[50px] bPhone:h-[50px]"
              />
              <p className=" text-[14px] font-semibold text-center ">
                {item?.name} (арт. {item?.code})
              </p>
            </div>
          );
        })}
      </AccordionContent>
    </AccordionItem>
  </Accordion>
);
