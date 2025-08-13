import { ItemDbRecordFullType } from "../item/item.mapper-types";
import { StepDbRecordType } from "../step/step.mapper-types";

export type CartDbRecordType = {
  id?: number;
  user_id: number;
  is_frozen: boolean;
  region_id: number;
  CartItems?: {
    id: number;
    cart_id: number;
    item_id: number;
    Item?: ItemDbRecordFullType;
  }[];
  CartStep?: {
    id: number;
    cart_id: number;
    step_id: number;
    Step?: StepDbRecordType;
    CartStepItemsByGroups?: {
      id: number;
      cart_step_id: number;
      item_id: number;
      group_id: number;
      Item: ItemDbRecordFullType;
    }[];
  }[];
};
