import { Query, QueryProps } from "@lib/domain/query.base";
import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class GetItemByCodeByQueryByQuery extends Query {
  @IsString()
  @IsNotEmpty()
  readonly code: string;

  @IsNumber()
  @IsNotEmpty()
  readonly regionId: number;

  constructor(props: QueryProps<GetItemByCodeByQueryByQuery>) {
    super(props);

    this.code = props.code;
    this.regionId = props.regionId;
  }
}
