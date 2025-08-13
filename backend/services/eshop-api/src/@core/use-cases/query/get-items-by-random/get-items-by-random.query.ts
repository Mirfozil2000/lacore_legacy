import { Query, QueryProps } from "@lib/domain/query.base";
import {
  IsArray,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
} from "class-validator";

export class GetItemsByRandomQuery extends Query {
  @IsOptional()
  @IsNumber()
  take?: number;

  @IsNumber()
  regionId: number;

  constructor(props: QueryProps<GetItemsByRandomQuery>) {
    super(props);

    this.take = props.take;
    this.regionId = props.regionId;
  }
}
