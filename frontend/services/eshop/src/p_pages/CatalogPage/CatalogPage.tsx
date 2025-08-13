import { FC } from "react";

import { BreadCrumbs, CatalogFilters } from "@/features";
import { BlockLayout } from "@/layouts";
import { PageTitle, CatalogLinksMenu } from "@/shared/components";
import { cn } from "@/shared/utils";
import { CatalogItemList, CatalogPageParams } from "@/widgets/CatalogItemList";

export const CatalogPage: FC<CatalogPageParams> = ({ params, searchParams }) => (
  <>
    <BlockLayout bg="secondary" padding="breadCrumbs">
      <BreadCrumbs />
      <PageTitle className="mt-[32px] sPhone:mt-[40px] bPhone:mt-[32px] sTablet:mt-[36px] bTablet:mt-[36px]" />
    </BlockLayout>
    <BlockLayout bg="secondary" padding="catalog">
      <div className="flex">
        <div
          className={cn(
            "min-w-[288px] w-[288px] max-w-[288px]",
            "max-sLaptop:min-w-[24%] max-sLaptop:w-[24%] max-sLaptop:max-w-[24%]",
            "max-mTablet:hidden"
          )}
        >
          <div className="sticky top-[96px]">
            <h3 className="text-lg font-semibold text-[#372D28] mb-4">
              Каталог
            </h3>
            <CatalogLinksMenu />
            <CatalogFilters searchParams={searchParams} />
          </div>
        </div>
        <CatalogItemList params={params} searchParams={searchParams} />
      </div>
    </BlockLayout>
  </>
);
