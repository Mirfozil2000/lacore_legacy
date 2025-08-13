import { FC, FormEvent, useCallback } from "react";

import {
  Button,
  ButtonProps,
  HeartIcon,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@lacore/components";

import { ItemCode } from "@/entities/items";

interface AddToFavouriteButtonProps extends ButtonProps {
  code: ItemCode;
}

export const AddToFavouriteButton: FC<AddToFavouriteButtonProps> = ({
  children,
  code,
  ...buttonProps
}) => {
  const addToFav = useCallback(
    (e: FormEvent) => {
      const _ = code;
      e.preventDefault();
      e.stopPropagation();
    },
    [code]
  );

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button {...buttonProps} onClick={addToFav} rightIcon={<HeartIcon />}>
            {children}
          </Button>
        </TooltipTrigger>
        <TooltipContent>Добавить в корзину</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
