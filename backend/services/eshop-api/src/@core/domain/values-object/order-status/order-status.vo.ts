import { ValuesObject } from "@lib/domain/vo.base";

export interface OrderStatusVOProps {
  id: number;
  orderId?: number;
  statusId: number;
  statusSlug: string;
  createdAt?: Date;
}

export class OrderStatusVO extends ValuesObject<OrderStatusVOProps> {
  public get getAll() {
    return {
      id: this.props.id,
      orderId: this.props?.orderId,
      statusId: this.props.statusId,
      statusSlug: this.props.statusSlug,
      createdAt: this.props?.createdAt,
    };
  }
}
