import { Query, QueryProps } from "@lib/domain/query.base";
import { IsNumber } from "class-validator";

export class GetAllStepsQuery extends Query {
  @IsNumber()
  regionId: number;

  constructor(props: QueryProps<GetAllStepsQuery>) {
    super(props);

    this.regionId = props.regionId;
  }
}
