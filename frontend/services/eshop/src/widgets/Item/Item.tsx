"use client";

import { FC, useEffect, useMemo, useState } from "react";

import { useUnit } from "effector-react";

import { $itemsMap } from "@/entities/items";
import { loadFullItemByCode } from "@/features/LoadItemByCode/store";
import { PageTitle, Skeleton } from "@/shared/components";

import { ItemLayout, ItemLayoutSkeleton } from "./components";
import { addToRecentSeenItems } from "./hooks/addToRecentSeenItems";
import { $itemCode } from "./store";

export type ItemPageParams = {
  params: {
    slug: string;
    code: string;
  };
};

export const Item: FC<ItemPageParams> = ({ params }) => {
  const [itemCode, itemsMap] = useUnit([$itemCode, $itemsMap]);

  const item = useMemo(() => itemsMap[itemCode], [itemsMap, itemCode]);

  const isLoading = useMemo(() => !itemCode, [itemCode]);

  const [count, setCount] = useState(1);

  useEffect(() => {
    if (item) return () => addToRecentSeenItems(item);
  }, [item]);

  useEffect(() => {
    loadFullItemByCode(params.code);
  }, [params.code]);

  return (
    <>
      {!isLoading && item ? (
        <PageTitle
          className={"h-max bTablet:max-w-[70%] mt-0 bTablet:mt-0 bPhone:mt-0"}
          title={item.name}
        />
      ) : (
        <Skeleton className="max-bPhone:w-full bPhone:w-[70%] sTablet:w-[40%] h-12 mt-8 sPhone:mt-[40px] bPhone:mt-8 sTablet:mt-9" />
      )}
      <div className="mt-6 mPhone:mt-9 mbTablet:mt-[52px]">
        {!isLoading && item ? (
          <ItemLayout
            count={count}
            setCount={setCount}
            item={item}
            code={params.code}
          />
        ) : (
          <ItemLayoutSkeleton />
        )}
      </div>
    </>
  );
};
