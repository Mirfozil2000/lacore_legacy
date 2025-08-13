"use client";

import { FC, useMemo } from "react";

import { useUnit } from "effector-react";

import { ItemCard } from "@/complex/ItemCard";
import { $itemsMap, Item } from "@/entities/items";
import { $mainPageItemsCodes } from "@/features/MainPageItems/store";
import { SkletonItems } from "@/shared/components";

export const ProffitableOffer: FC = () => {
  const [{ proffitableItems }, itemsMap] = useUnit([
    $mainPageItemsCodes,
    $itemsMap,
  ]);
  const items = useMemo(
    () => proffitableItems.map((itemCode) => itemsMap[itemCode]),
    [proffitableItems, itemsMap]
  );

  return (
    <div className=" mt-6">
      <div className="grid grid-cols-2 sTablet:grid-cols-3 bTablet:grid-cols-4 gap-3 bPhone:gap-6">
        {items.length ? (
          <>
            {items?.map((item: Item, id) => (
              <ItemCard
                key={id}
                className="sTablet:last:hidden bTablet:last:flex"
                item={item}
              />
            ))}
          </>
        ) : (
          <SkletonItems />
        )}
      </div>
    </div>
  );
};
