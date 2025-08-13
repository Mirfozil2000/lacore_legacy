import { Query, QueryProps } from "@lib/domain/query.base";
import { IsNumber } from "class-validator";

export class FindCartByUserIdQuery extends Query {
  @IsNumber()
  userId: number;

  @IsNumber()
  regionId: number;

  constructor(props: QueryProps<FindCartByUserIdQuery>) {
    super(props);

    this.userId = props.userId;
    this.regionId = props.regionId;
  }
}
