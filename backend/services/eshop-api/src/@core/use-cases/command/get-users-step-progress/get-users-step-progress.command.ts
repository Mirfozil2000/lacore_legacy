import { Command, CommandProps } from "@lib/domain/command.base";
import { IsNumber, IsOptional } from "class-validator";

export class GetUsersStepProgressByDateCommand extends Command {
  @IsNumber()
  userId: number;

  @IsNumber()
  regionId: number;

  @IsNumber()
  yearMonth: number;

  @IsOptional()
  getCurrentStepDetails?: boolean;

  constructor(props: CommandProps<GetUsersStepProgressByDateCommand>) {
    super(props);

    this.userId = props.userId;
    this.regionId = props.regionId;
    this.yearMonth = props.yearMonth;
    this.yearMonth = props.yearMonth;
    this.getCurrentStepDetails = props.getCurrentStepDetails;
  }
}
