import { StepsPricesVO } from "@core/domain/values-object";

export type StepItemsGroup = {
  itemGroupId: string;
  items: StepItem[];
};

export type StepItem = {
  itemId: number;
  name: string;
  code: string;
  catalogSlug: string;
};

export interface StepEntityProps {
  id?: number;

  code: string;

  bonusPrice: number; // сколько баллов стоит шаг
  step: number; // расположение шага в очереди шагов

  items: {
    itemGroupId: string;
    items: StepItem[];
  }[];
  prices: StepsPricesVO[];
}

export interface StepEntityResponse {
  id?: number;
  code: string;
  bonusPrice: number; // сколько баллов стоит шаг
  step: number; // расположение шага в очереди шагов
  items: {
    itemGroupId: string;
    items: {
      itemId: number;
      name: string;
      code: string;
      catalogSlug: string;
    }[];
  }[];
  price: {
    retailPrice: number;
    distributorPrice: number;
    currencySlug: string;
  };
}
