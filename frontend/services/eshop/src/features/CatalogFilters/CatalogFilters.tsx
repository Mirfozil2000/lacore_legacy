"use client";

import { FC, useEffect } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@lacore/components";

import { FilterByPrice, CleanAllFilters } from "./components";
import { changePriceFilter } from "./store";

export type CatalogPageSearchParams = {
  priceFrom: string;
  priceTo: string;
};

export const CatalogFilters: FC<{ searchParams: CatalogPageSearchParams }> = ({
  searchParams,
}) => {
  useEffect(() => {
    changePriceFilter({
      from: searchParams.priceFrom,
      to: searchParams.priceTo,
    });
  }, [searchParams?.priceFrom, searchParams?.priceTo]);

  return (
    <>
      <Accordion type="single" collapsible>
        <AccordionItem value="Цена">
          <AccordionTrigger className="p-4">Цена</AccordionTrigger>
          <AccordionContent className="px-4">
            <FilterByPrice />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <CleanAllFilters />
    </>
  );
};
