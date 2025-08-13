"use client";

import { FC, useCallback, useMemo, useState } from "react";

import { Button } from "@lacore/components";
import { useUnit } from "effector-react";

import { ItemCard } from "@/complex/ItemCard";
import { Item, $itemsMap } from "@/entities/items";
import { BigInfoIcon } from "@/features/RecentItems";
import { SkletonItems } from "@/shared/components";

import {
  $catalogItemsLoading,
  $catalogSlugMap,
  $filteredCatalogItems,
} from "../store";

export const ItemsList: FC<{ catalogSlug: string }> = ({ catalogSlug }) => {
  const [cardsShown, setCardsShown] = useState(12);

  const loading = useUnit($catalogItemsLoading);

  const showMore = useCallback(() => setCardsShown((prev) => (prev += 12)), []);

  const [catalogSlugMap, itemMap, filteredCatalogItems] = useUnit([
    $catalogSlugMap,
    $itemsMap,
    $filteredCatalogItems,
  ]);

  const allSlugItems = useMemo(
    () =>
      filteredCatalogItems?.itemCodes?.length
        ? filteredCatalogItems?.itemCodes?.map((code) => itemMap[code]) || []
        : catalogSlugMap[catalogSlug]?.itemCodes?.map((code) => itemMap[code]),
    [catalogSlug, catalogSlugMap, itemMap, filteredCatalogItems]
  );

  const hasNoItems = useMemo(
    () => Array.isArray(allSlugItems) && allSlugItems?.length === 0,
    [allSlugItems]
  );

  const items = useMemo(
    () => allSlugItems?.slice(0, cardsShown),
    [allSlugItems, cardsShown]
  );

  return (
    <>
      {hasNoItems && !loading ? (
        <div className="flex justify-center items-center w-full h-[424px]">
          <div className="w-full max-w-[602px] flex flex-col items-center">
            <BigInfoIcon />
            <p className="text-center mt-6 font-semibold text-xl">
              Список товаров по указанным фильтрам пуст
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sbPhoneCatalog:grid-cols-3 gap-3 bPhone:gap-6">
          {loading || !items?.length ? (
            <SkletonItems count={6} />
          ) : (
            items?.map((item: Item, id) => <ItemCard key={id} item={item} />)
          )}
        </div>
      )}

      {cardsShown < allSlugItems?.length && (
        <div className="w-full flex justify-center mt-6">
          <Button onClick={showMore}>Показать больше</Button>
        </div>
      )}
    </>
  );
};
