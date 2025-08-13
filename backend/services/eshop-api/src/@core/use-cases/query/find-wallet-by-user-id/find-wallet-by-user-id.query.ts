import { QueryProps, Query } from "@lib/domain/query.base";
import { IsNumber } from "class-validator";

export class FindWalletByUserIdQuery extends Query {
  @IsNumber()
  userId: number;

  @IsNumber()
  regionId: number;

  constructor(props: QueryProps<FindWalletByUserIdQuery>) {
    super(props);

    this.userId = props.userId;
    this.regionId = props.regionId;
  }
}
