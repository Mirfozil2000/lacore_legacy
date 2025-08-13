import { Query, QueryProps } from "@lib/domain/query.base";
import { ArgumentNotProvidedException } from "@lib/exception";
import { IsNumber, IsOptional, IsString } from "class-validator";

export class GetStepByIdOrCodeQuery extends Query {
  @IsNumber()
  regionId: number;

  @IsNumber()
  @IsOptional()
  stepId?: number;

  @IsString()
  @IsOptional()
  stepCode?: string;

  constructor(props: QueryProps<GetStepByIdOrCodeQuery>) {
    super(props);

    this.regionId = props.regionId;
    this.stepId = props.stepId;
    this.stepCode = props.stepCode;

    if (!this.stepId && !this.stepCode) {
      throw new ArgumentNotProvidedException({
        message: "no_step_indexes_provided",
      });
    }
  }
}
