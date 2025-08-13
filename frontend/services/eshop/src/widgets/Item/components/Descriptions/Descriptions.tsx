import { FC } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Step,
  Stepper,
  useLinearStepper,
} from "@lacore/components";

import { config } from "@/entities/config";
import { Item } from "@/entities/items";
import { LinearStepperHeader } from "@/shared/components";

import { Keys, order, translation } from "./const";

type DescriptionsProps = {
  item: Item;
};

export const Descriptions: FC<DescriptionsProps> = ({ item }) => {
  const linearControl = useLinearStepper({ order, initialStepId: order[0] });
  return (
    <>
      {config.isMobile ? (
        <Accordion type="single" collapsible>
          {order.map((key) => (
            <AccordionItem key={key} value={key}>
              <AccordionTrigger>{translation[key]}</AccordionTrigger>
              <AccordionContent>
                <p className="text-[#372D28]">{item?.details?.[key]}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <>
          <LinearStepperHeader
            tabs={order}
            translation={translation}
            control={linearControl}
          />
          <Stepper control={linearControl}>
            <Step id={Keys.DESCRIPTION}>
              <p className="text-[#372D28]">{item?.details?.description}</p>
            </Step>
            <Step id={Keys.COMPOSITION}>
              <p className="text-[#372D28]">{item?.details?.composition}</p>
            </Step>
            <Step id={Keys.USAGE}>
              <p className="text-[#372D28]">{item?.details?.usage}</p>
            </Step>
          </Stepper>
        </>
      )}
    </>
  );
};
