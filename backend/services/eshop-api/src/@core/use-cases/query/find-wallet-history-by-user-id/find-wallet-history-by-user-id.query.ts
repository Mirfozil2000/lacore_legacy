import { QueryProps, Query } from "@lib/domain/query.base";
import { IsNumber, IsOptional } from "class-validator";

export class FindWalletHistoryByUserIdQuery extends Query {
  @IsNumber()
  userId: number;

  @IsNumber()
  regionId: number;

  @IsOptional()
  @IsNumber()
  offset?: number;

  @IsOptional()
  @IsNumber()
  limit?: number;

  @IsOptional()
  @IsNumber()
  fromDate?: number;

  @IsOptional()
  @IsNumber()
  toDate?: number;

  constructor(props: QueryProps<FindWalletHistoryByUserIdQuery>) {
    super(props);

    this.userId = props.userId;
    this.regionId = props.regionId;
    this.offset = props.offset;
    this.limit = props.limit;
    this.fromDate = props.fromDate;
    this.toDate = props.toDate;
  }
}
