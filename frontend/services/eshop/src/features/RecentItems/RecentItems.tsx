"use client";

import { FC, useEffect, useState } from "react";

import { ItemCard } from "@/complex/ItemCard";
import { Item } from "@/entities/items";
import { SkletonItems } from "@/shared/components";
import { cn } from "@/shared/utils";

import { NoItemsBanner } from "./components";

export const RecentItems: FC = () => {
  const [recent, setLastItems] = useState<Item[]>([]);

  useEffect(() => {
    const json = localStorage.getItem("recentItems") || "";
    const recentItemCodes: Item[] = !json.length
      ? []
      : JSON.parse(json).reverse();

    setLastItems(recentItemCodes);
  }, []);

  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);
  }, []);

  return (
    <>
      {isLoading ? (
        <div className="grid grid-cols-2 sTablet:grid-cols-3 bTablet:grid-cols-4 gap-3 bPhone:gap-6 mt-[24px]">
          <SkletonItems />
        </div>
      ) : (
        <>
          {recent.length ? (
            <div className="grid grid-cols-2 sTablet:grid-cols-3 bTablet:grid-cols-4 gap-3 bPhone:gap-6 mt-[24px]">
              {recent.map((item, id) => (
                <ItemCard
                  className={cn(
                    recent.length === 4
                      ? "sTablet:last:hidden bTablet:last:flex"
                      : ""
                  )}
                  key={id}
                  item={item}
                />
              ))}
            </div>
          ) : (
            <NoItemsBanner />
          )}
        </>
      )}
    </>
  );
};
