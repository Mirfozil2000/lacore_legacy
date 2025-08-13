import { CatalogSlug } from "../catalog";
import { CurrencySlug } from "../currency";
import { ItemCode } from "../items";

export type StepCode = string;

export type Step = {
  code: StepCode;
  price: {
    currencySlug: CurrencySlug;
    retailPrice: number;
    distributorPrice: number;
  };
  step: number;
  bonusPrice?: number;
  items: StepItemGroup[];
};

export type StepItemGroup = {
  itemGroupId: string;
  items: StepItem[];
};

export type LandingStepsArray = Array<Array<Step>>;

export type CartStep = {
  id: number;
  code: StepCode;
  price: {
    currencySlug: CurrencySlug;
    retailPrice: number;
    distributorPrice: number;
  };
  step: number;
  bonusPrice?: number;
  items: StepItemGroupOrderAndCart[];
};

export interface OrderStep {
  id: number;
  step: number;
  code: string;
  distributorPrice: number;
  retailPrice: number;
  currencySlug: CurrencySlug;
  items: StepItemGroupOrderAndCart[];
}

export type StepItemGroupOrderAndCart = {
  itemGroupId: string;
  item: StepItem;
};

export type StepItem = {
  name: string;
  catalogSlug: CatalogSlug;
  code: ItemCode;
  itemId: number;
};
