import { ValuesObject } from "@lib/domain/vo.base";

export interface OrderItemVOProps {
  id: number;
  quantity: number;
  item_id: number;
  distributor_price: number;
  retail_price: number;
  currency_id: number;
  currency_slug: string;
  bonus: number;
  code?: string;
  name?: string;
  catalogSlug?: string;
}

const multiply = (x: number, y: number) => Math.imul(x * 100, y * 100) / 10000;

export class OrderItemVO extends ValuesObject<OrderItemVOProps> {
  public get getAll() {
    return {
      quantity: this.props.quantity,
      itemId: this.props.item_id,
      distributorPrice: this.props.distributor_price,
      retailPrice: this.props.retail_price,
      currency_slug: this.props.currency_slug,
      currencyId: this.props.currency_id,
      bonus: this.props.bonus,
      code: this.props.code,
      name: this.props.name,
      catalogSlug: this.props.catalogSlug,
    };
  }

  public get getPointsSum() {
    return multiply(this.props.quantity, this.props.bonus);
  }
}
