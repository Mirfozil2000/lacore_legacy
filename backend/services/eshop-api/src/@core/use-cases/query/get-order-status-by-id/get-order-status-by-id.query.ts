import { QueryProps, Query } from "@lib/domain/query.base";
import { IsNumber } from "class-validator";

export class GetOrderStatusByOrderIdQuery extends Query {
  @IsNumber()
  userId: number;

  @IsNumber()
  regionId: number;

  @IsNumber()
  orderId: number;

  constructor(props: QueryProps<GetOrderStatusByOrderIdQuery>) {
    super(props);

    this.userId = props.userId;
    this.regionId = props.regionId;
    this.orderId = props.orderId;
  }
}
