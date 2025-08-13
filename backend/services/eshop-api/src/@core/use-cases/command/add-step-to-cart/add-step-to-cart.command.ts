import { Command, CommandProps } from "@lib/domain/command.base";
import { ArgumentNotProvidedException } from "@lib/exception";
import { IsNumber, IsObject, IsOptional, IsString } from "class-validator";

export class AddStepToCartCommand extends Command {
  @IsNumber()
  userId: number;

  @IsNumber()
  @IsOptional()
  stepId?: number;

  @IsString()
  @IsOptional()
  stepCode?: string;

  @IsNumber()
  regionId: number;

  @IsObject()
  stepItems: Record<string, string>;

  constructor(props: CommandProps<AddStepToCartCommand>) {
    super(props);

    this.userId = props.userId;
    this.stepId = props.stepId;
    this.stepCode = props.stepCode;
    this.regionId = props.regionId;
    this.stepItems = props.stepItems;

    if (!this.stepId && !this.stepCode) {
      throw new ArgumentNotProvidedException({
        message: "no_step_indexes_provided",
      });
    }
  }
}
