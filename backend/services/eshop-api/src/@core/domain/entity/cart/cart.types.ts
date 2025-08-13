import { RegionVO } from "@core/domain/values-object";
import { StepEntityResponse } from "../step/step.types";
import { StepEntity } from "../step/step.entity";
import { ItemEntity } from "../item/item.entity";
import { ItemEntityResponse } from "../item/item.types";

export interface CartEntityProps {
  id?: number;
  isFrozen: boolean;
  userId: number;
  region: RegionVO;
  cartItems?: { item: ItemEntity; quantity: number }[];
  cartStep?: StepEntity;
}

export interface CartStepResponse {
  id?: number;
  code: string;
  bonusPrice: number; // сколько баллов стоит шаг
  step: number; // расположение шага в очереди шагов
  items: {
    itemGroupId: string;
    item: {
      itemId: number;
      name: string;
      code: string;
      catalogSlug: string;
    };
  }[];
  price: {
    retailPrice: number;
    distributorPrice: number;
    currencySlug: string;
  };
}

export interface CartResponse {
  id: number;
  isFrozen: boolean;
  items: ItemEntityResponse[];
  step: CartStepResponse | null | undefined;
  cartCount: number;
  cartPoints: number;
}
