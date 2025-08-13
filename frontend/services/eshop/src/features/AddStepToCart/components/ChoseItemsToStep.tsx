import { FC, useCallback, useEffect } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@lacore/components";
import { useUnit } from "effector-react";

import { StepItem, StepItemGroup } from "@/entities/step";
import { ItemForStepSelect } from "@/shared/components";

import { $chosenStepItemsByGroupId, selectItemToStep } from "../strore";

export const ChooseItemsToStep: FC<{ itemGroups?: StepItemGroup[] }> = ({
  itemGroups,
}) => {
  const [choosenStepItemsByGroupId] = useUnit([$chosenStepItemsByGroupId]);

  const handleChoosen = useCallback((groupIndex: string, value: StepItem) => {
    selectItemToStep({ [groupIndex]: value });
  }, []);

  useEffect(() => {
    itemGroups?.forEach(({ items, itemGroupId }) => {
      if (items?.length === 1) {
        selectItemToStep({ [itemGroupId]: items[0] });
      }
    });
  }, [itemGroups]);

  return (
    <Accordion type="single" collapsible className="w-full mb-4">
      {itemGroups?.map(({ itemGroupId, items }) => (
        <AccordionItem value={`item-${itemGroupId}`} key={itemGroupId}>
          <AccordionTrigger>
            {choosenStepItemsByGroupId[itemGroupId]?.code
              ? `Выбран товар с арт. ${
                  choosenStepItemsByGroupId[+itemGroupId].code
                }`
              : `Выберите ${+itemGroupId + 1}й товар`}
          </AccordionTrigger>
          <AccordionContent>
            {Array.isArray(items) &&
              items.map((stepItem) => (
                <ItemForStepSelect
                  item={stepItem}
                  key={stepItem.code}
                  isChosenValue={
                    choosenStepItemsByGroupId[String(itemGroupId)]?.code ===
                    stepItem.code
                  }
                  onClick={() => handleChoosen(itemGroupId, stepItem)}
                />
              ))}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};
