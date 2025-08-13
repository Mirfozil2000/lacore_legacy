"use client";

import { FC, useEffect, useMemo } from "react";

import { useUnit } from "effector-react";

import { ItemCard } from "@/complex/ItemCard";
import { ItemCode, $itemsMap } from "@/entities/items";
import { SkletonItems } from "@/shared/components";
import { cn } from "@/shared/utils";

import { $similarItemsCodesMap, getSimilarItems } from "./store";

export const SimilarItems: FC<{ itemCode: ItemCode }> = ({ itemCode }) => {
  const [similarItemsCodesMap, itemMap] = useUnit([
    $similarItemsCodesMap,
    $itemsMap,
  ]);

  const similarItems = useMemo(
    () => similarItemsCodesMap?.[itemCode]?.map((code) => itemMap[code]),
    [similarItemsCodesMap, itemMap, itemCode]
  );

  const itemDetails = useMemo(() => itemMap[itemCode], [itemMap, itemCode]);

  const isLoading = useMemo(() => !similarItems?.length, [similarItems]);

  useEffect(() => {
    if (itemDetails?.catalogSlug) getSimilarItems(itemDetails.code);
  }, [itemDetails]);

  return (
    <>
      {isLoading ? (
        <div className="grid grid-cols-2 sTablet:grid-cols-3 bTablet:grid-cols-4 gap-3 bPhone:gap-6 mt-[24px]">
          <SkletonItems />
        </div>
      ) : (
        <div className="grid grid-cols-2 sTablet:grid-cols-3 bTablet:grid-cols-4 gap-3 bPhone:gap-6 mt-[24px]">
          {similarItems?.map((item, id) => (
            <ItemCard
              className={cn(
                similarItems.length === 4
                  ? "sTablet:last:hidden bTablet:last:flex"
                  : ""
              )}
              key={id}
              item={item}
            />
          ))}
        </div>
      )}
    </>
  );
};
