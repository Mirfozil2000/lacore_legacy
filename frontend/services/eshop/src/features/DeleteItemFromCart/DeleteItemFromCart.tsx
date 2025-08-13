import { FC, FormEvent, useCallback } from "react";

import { Button, CrossIcon } from "@lacore/components";

import { deleteSelectedFromCart } from "@/entities/cart";
import { ItemCode } from "@/entities/items";

type DeleteItemFromCartProps = {
  itemCode: ItemCode;
  className?: string;
  icon?: React.JSX.Element;
};

export const DeleteItemFromCart: FC<DeleteItemFromCartProps> = ({
  itemCode,
  className,
  icon,
}) => {
  const onDeleteItem = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (itemCode) {
        deleteSelectedFromCart({ itemCodeArray: [itemCode] });
      }
    },
    [itemCode]
  );

  return (
    <Button
      variant="onlyText"
      size={"icon"}
      className={className}
      onClick={onDeleteItem}
    >
      {icon ? icon : <CrossIcon />}
    </Button>
  );
};
