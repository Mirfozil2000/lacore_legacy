import { Query, QueryProps } from "@lib/domain/query.base";
import { IsNumber } from "class-validator";

export class GetUsersPersonalPointsByDateQuery extends Query {
  @IsNumber()
  userId: number;

  @IsNumber()
  regionId: number;

  @IsNumber()
  yearMonth: number;

  constructor(props: QueryProps<GetUsersPersonalPointsByDateQuery>) {
    super(props);

    this.userId = props.userId;
    this.regionId = props.regionId;
    this.yearMonth = props.yearMonth;
  }
}
