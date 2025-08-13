import { QueryProps, Query } from "@lib/domain/query.base";
import { IsNumber } from "class-validator";

export class FindOrderByIdQuery extends Query {
  @IsNumber()
  userId: number;

  @IsNumber()
  regionId: number;

  @IsNumber()
  orderId: number;

  constructor(props: QueryProps<FindOrderByIdQuery>) {
    super(props);

    this.userId = props.userId;
    this.regionId = props.regionId;
    this.orderId = props.orderId;
  }
}
