import { FC, useCallback } from "react";

import { TrashIcon, Button } from "@lacore/components";

import { deleteSelectedFromCart } from "@/entities/cart";
import { ItemCode } from "@/entities/items";
import { StepCode } from "@/entities/step";

type DeleteSelectedItemsFromCartProps = {
  stepCode: StepCode | undefined;
  itemCodeArray: ItemCode[];
};

export const DeleteSelectedItemsFromCart: FC<
  DeleteSelectedItemsFromCartProps
> = (selectedItems) => {
  const deleteSelectedItems = useCallback(
    () => deleteSelectedFromCart({ ...selectedItems }),
    [selectedItems]
  );

  return (
    <Button
      variant="onlyText"
      className="font-medium whitespace-nowrap items-center gap-[8px] text-[16px]  max-bTablet:text-[14px] flex text-[#736B68]"
      onClick={deleteSelectedItems}
    >
      <p className="hidden bPhone:block">Удалить выбранные</p>
      <TrashIcon />
    </Button>
  );
};
