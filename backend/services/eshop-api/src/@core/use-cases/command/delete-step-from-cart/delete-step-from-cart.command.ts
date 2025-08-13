import { Command, CommandProps } from "@lib/domain/command.base";
import { ArgumentNotProvidedException } from "@lib/exception";
import { IsNumber, IsOptional, IsString } from "class-validator";

export class DeleteStepFromCartCommand extends Command {
  @IsNumber()
  userId: number;

  @IsOptional()
  @IsNumber()
  stepId?: number;

  @IsOptional()
  @IsString()
  stepCode?: string;

  @IsNumber()
  regionId: number;

  constructor(props: CommandProps<DeleteStepFromCartCommand>) {
    super(props);

    this.userId = props.userId;
    this.stepId = props.stepId;
    this.stepCode = props.stepCode;
    this.regionId = props.regionId;

    if (!this.stepId && !this.stepCode) {
      throw new ArgumentNotProvidedException({
        message: "no_step_indexes_provided",
      });
    }
  }
}
