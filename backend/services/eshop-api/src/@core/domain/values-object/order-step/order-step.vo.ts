import { ValuesObject } from "@lib/domain/vo.base";

export interface OrderStepVOProps {
  order_id?: number;
  id: number;
  step: number;
  code: string;
  currency_id: number;
  distributor_price: number;
  retail_price: number;
  itemsByGroup: {
    group_id?: number;
    item_id: number;
    item?: {
      id: number;
      code: string;
      name: string;
      catalogSlug: string;
    };
  }[];
}

export class OrderStepVO extends ValuesObject<OrderStepVOProps> {
  public get getAll() {
    return {
      id: this.props.id,
      step: this.props.step,
      code: this.props.code,
      orderId: this.props.order_id,
      currencyId: this.props.currency_id,
      distributorPrice: this.props.distributor_price,
      retailPrice: this.props.retail_price,
      itemsByGroup: this.props.itemsByGroup.map(
        ({ group_id, item_id, item }) => ({
          groupId: group_id,
          itemId: item_id,
          item,
        })
      ),
    };
  }
}
