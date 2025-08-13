import { FC, FormEvent, useCallback } from "react";

import {
  Button,
  ButtonProps,
  ShoppingBagIcon,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@lacore/components";

import { addItemToCart } from "@/entities/cart";
import { config } from "@/entities/config";
import { ItemCode } from "@/entities/items";
import { createNotification } from "@/features/Notification/stores";

interface AddToCartButtonProps extends ButtonProps {
  count?: number;
  code: ItemCode;
}

export const AddToCartButton: FC<AddToCartButtonProps> = ({
  children,
  count = 1,
  code,
  ...buttonProps
}) => {
  const addToCart = useCallback(
    (e: FormEvent) => {
      const _ = code + count;
      if (config.isAuth) {
        addItemToCart(code);
      } else {
        createNotification({
          message: "Для покупки, пожалуйста, зарегистрируйтесь",
          skipIfExist: true,
          type: "error",
        });
      }
      e.preventDefault();
      e.stopPropagation();
    },
    [code, count]
  );
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            {...buttonProps}
            onClick={addToCart}
            rightIcon={<ShoppingBagIcon />}
          >
            {children}
          </Button>
        </TooltipTrigger>
        <TooltipContent>Добавить в корзину</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
