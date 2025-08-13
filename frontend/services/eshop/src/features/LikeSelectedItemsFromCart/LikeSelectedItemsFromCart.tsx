import { FC, useCallback } from "react";

import { Button, HeartIcon } from "@lacore/components";

import { ItemCode } from "@/entities/items";

type LikeSelectedItemsFromCartProps = {
  selectedItems: ItemCode[];
};

// Outside on delete in future
// or get onDelete from props (idk)
function onLike(items: ItemCode[]): void {
  console.log("like ----> ", items);
}

export const LikeSelectedItemsFromCart: FC<LikeSelectedItemsFromCartProps> = ({
  selectedItems,
}) => {
  const likeSelectedItems = useCallback(
    () => onLike(selectedItems),
    [selectedItems]
  );

  return (
    <Button
      variant="onlyText"
      className="font-medium whitespace-nowrap items-center gap-[8px] text-[16px]  max-bTablet:text-[14px] flex text-[#736B68]"
      onClick={likeSelectedItems}
    >
      <p className="hidden bPhone:block">Отложить выбранные</p>
      <HeartIcon />
    </Button>
  );
};
