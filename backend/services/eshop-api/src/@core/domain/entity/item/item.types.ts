import {
  CatalogVO,
  ItemDetailsVO,
  ItemPersonalPointsVO,
  ItemPricesVO,
  SeriesVO,
} from "@core/domain/values-object";

export interface ItemEntityProps {
  id?: number;

  name: string;
  code: string;

  details: ItemDetailsVO;
  isNew: boolean;
  series?: SeriesVO;
  catalog: CatalogVO;
  prices: ItemPricesVO[];
  personalPoints: ItemPersonalPointsVO[];
}

export interface ItemEntityResponse {
  id: number;
  code: string;
  name: string;
  isNew: boolean;
  details: {
    description?: string;
    composition?: string;
    usage?: string;
  };
  series?: string;
  catalogSlug: string;
  price: {
    retailPrice: number;
    distributorPrice: number;
    currencySlug: string;
    personalPoints: number;
  };
  points: number;
  quantity?: number
}
