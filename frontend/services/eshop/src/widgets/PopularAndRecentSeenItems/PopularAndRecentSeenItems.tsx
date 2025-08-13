"use client";

import { FC } from "react";

import {
  Step,
  Stepper,
  useLinearStepper,
  useCircleStepper,
} from "@lacore/components";

import { config } from "@/entities/config";
import { ItemCode } from "@/entities/items";
import { RecentItems } from "@/features/RecentItems";
import { SimilarItems } from "@/features/SimilarItems";
import {
  LinearStepperHeader,
  CarouselStepperHeader,
} from "@/shared/components";

import { titles, order, ItemInfoSteps } from "./const";

export const PopularAndRecentSeenItems: FC<{ itemCode: ItemCode }> = ({
  itemCode,
}) => {
  const linearControl = useLinearStepper({ order, initialStepId: order[0] });
  const circleControl = useCircleStepper({ order, initialStepId: order[0] });

  return (
    <>
      {config.isMobile ? (
        <>
          <CarouselStepperHeader titles={titles} control={circleControl} />
          <Stepper control={circleControl}>
            <Step id={ItemInfoSteps.SIMILAR}>
              <SimilarItems itemCode={itemCode} />
            </Step>
            <Step id={ItemInfoSteps.RECENT}>
              <RecentItems />
            </Step>
          </Stepper>
        </>
      ) : (
        <>
          <LinearStepperHeader
            tabs={order}
            translation={titles}
            control={linearControl}
          />
          <Stepper control={linearControl}>
            <Step id={ItemInfoSteps.SIMILAR}>
              <SimilarItems itemCode={itemCode} />
            </Step>
            <Step id={ItemInfoSteps.RECENT}>
              <RecentItems />
            </Step>
          </Stepper>
        </>
      )}
    </>
  );
};
