import { FilterSlug } from "./filters";
import { SeriesSlug } from "./series";
import { CatalogSlug } from "../catalog";
import { CurrencySlug } from "../currency";

export type ItemCode = string;

export type Item = {
  id?: number;
  code: ItemCode;
  name: string;
  details?: {
    description?: string;
    composition?: string;
    usage?: string;
  };
  price: {
    distributorPrice: number;
    retailPrice: number;
    currencySlug: CurrencySlug;
    salePercent?: number;
  };
  points: number;
  isNew: boolean;
  seriesSlug?: SeriesSlug;
  catalogSlug: CatalogSlug;
  filtersBySlug?: Record<FilterSlug, boolean>;
};

export type ItemDbResponse = {
  id: number;
  code: ItemCode;
  name: string;
  isNew: boolean;
  catalogSlug: CatalogSlug;
  seriesSlug?: SeriesSlug;
  details?: {
    description?: string;
    composition?: string;
    usage?: string;
  };
  price: {
    retailPrice: number;
    distributorPrice: number;
    currencySlug: CurrencySlug;
    personalPoints: number;
  };
};
