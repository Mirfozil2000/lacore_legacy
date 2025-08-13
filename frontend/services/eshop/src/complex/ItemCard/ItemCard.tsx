import { FC } from "react";

import { config } from "@/entities/config";
import { Item } from "@/entities/items";

import { ItemCardDesktop } from "./components/ItemCard/ItemCard.desktop";
import { ItemCardMobile } from "./components/ItemCard/ItemCard.mobile";

export const ItemCard: FC<{
  item: Item;
  className?: string;
}> = ({ ...props }) => (
  <>
    {config.isMobile ? (
      <ItemCardMobile {...props} />
    ) : (
      <ItemCardDesktop {...props} />
    )}
  </>
);
