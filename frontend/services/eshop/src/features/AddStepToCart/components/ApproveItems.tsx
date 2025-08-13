import { FC } from "react";

import { StepItem } from "@/entities/step";
import { ItemForStepSelect } from "@/shared/components";

export const ApproveItems: FC<{
  chosenStepItemsByGroupId: Record<number, StepItem>;
}> = ({ chosenStepItemsByGroupId }) => (
  <div>
    {Object.values(chosenStepItemsByGroupId).map((item) => (
      <ItemForStepSelect key={item.code} item={item} />
    ))}
  </div>
);
