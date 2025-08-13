import { StepItem } from "@core/domain/entity";
import { ValuesObject } from "@lib/domain/vo.base";

export interface StepItemsVOProps {
  id: number;
  StepsItemsGroups?: {
    id: number;
    step_id: number;
    item_id: number;
    group_id: number;
    Item?: {
      id: number;
      code: string;
      name: string;
      Catalog: {
        id: number;
        slug: string;
      };
    };
  }[];
}

export class StepItemsVO extends ValuesObject<StepItemsVOProps> {
  public get getItemsByGroups() {
    const itemsArray = this.props?.StepsItemsGroups?.map(({ Item }) => ({
      id: Item.id,
      name: Item.name,
      code: Item.code,
      catalogSlug: Item?.Catalog?.slug,
    }));

    const itemsObject: Record<string, StepItem> = {};
    itemsArray?.forEach((item) => {
      itemsObject[item.id] = { ...item, itemId: item.id };
    });

    const stepItemsByGroups: Record<string, StepItem[]> = {};
    this.props?.StepsItemsGroups?.forEach(({ group_id, Item }) => {
      stepItemsByGroups[group_id] = [
        ...(stepItemsByGroups[group_id] || []),
        itemsObject[String(Item.id)],
      ];
    });

    return Object.entries(stepItemsByGroups).map(([itemGroupId, items]) => ({
      itemGroupId,
      items,
    }));
  }
}
