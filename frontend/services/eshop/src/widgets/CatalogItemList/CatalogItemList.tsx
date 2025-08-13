"use client";

import { FC, useCallback, useEffect, useMemo } from "react";

import { useUnit } from "effector-react";

import { CatalogSlug } from "@/entities/catalog";
import { config } from "@/entities/config";
import { CatalogPageSearchParams } from "@/features";
import { Skeleton, SortItemsBlock } from "@/shared/components";

import { SortOptions, sortOptions } from "./const";
import { ItemsList } from "./ItemsList";
import {
  $catalogItemsLoading,
  $catalogSlugMap,
  $filteredCatalogItems,
  loadCatalogItems,
  setCatalogSort,
} from "./store";

export type CatalogPageParams = {
  params: { slug: CatalogSlug };
  searchParams: CatalogPageSearchParams;
};

export const CatalogItemList: FC<CatalogPageParams> = ({ params }) => {
  const [catalogMap, filteredItems, loading] = useUnit([
    $catalogSlugMap,
    $filteredCatalogItems,
    $catalogItemsLoading,
  ]);

  const curtemCodes = useMemo(
    () =>
      Array.isArray(filteredItems?.itemCodes)
        ? filteredItems?.itemCodes
        : catalogMap[params.slug]?.itemCodes,
    [params.slug, catalogMap, filteredItems]
  );

  const sort = useMemo(
    () =>
      filteredItems?.sort
        ? String(filteredItems?.sort)
        : String(catalogMap[params.slug]?.sort),
    [catalogMap, params.slug, filteredItems]
  );

  const total = useMemo(() => curtemCodes?.length, [curtemCodes]);

  const changeSort = useCallback(
    (value: SortOptions) =>
      sort ? setCatalogSort({ sortBy: value, isAuth: config.isAuth }) : null,
    [sort]
  );

  useEffect(() => {
    loadCatalogItems(params.slug);
  }, [params.slug]);

  return (
    <div className="mTablet:ml-6 w-full">
      <div className="mTablet:flex max-mTablet:flex-col max-mTablet:w-max mTablet:w-full flex-row justify-between mb-6">
        {loading || typeof total !== "number" ? (
          <Skeleton className="w-[150px] h-6 mb-1" />
        ) : (
          <>
            {!total ? (
              <span className="flex mb-1">
                <p className="text-sm font-medium text-[#736B68] mr-1">
                  Товаров не найдено
                </p>
              </span>
            ) : (
              <span className="flex mb-1">
                <p className="text-sm font-medium text-[#736B68] mr-1">
                  Товаров найдено
                </p>
                <p className="text-sm font-medium text-[#372D28]">{total}</p>
              </span>
            )}
          </>
        )}
        <div className="max-mTablet:w-full justify-end max-mTablet:flex">
          <SortItemsBlock
            options={sortOptions}
            value={sort}
            setValue={changeSort}
          />
        </div>
      </div>
      <ItemsList catalogSlug={params.slug} />
    </div>
  );
};
