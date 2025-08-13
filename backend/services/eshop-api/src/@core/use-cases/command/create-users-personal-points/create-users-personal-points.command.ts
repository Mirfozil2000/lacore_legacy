import { Command, CommandProps } from "@lib/domain/command.base";
import { IsNumber } from "class-validator";

export class CreateUsersPersonalPointsCommand extends Command {
  @IsNumber()
  userId: number;

  @IsNumber()
  regionId: number;

  @IsNumber()
  yearMonth: number;

  constructor(props: CommandProps<CreateUsersPersonalPointsCommand>) {
    super(props);

    this.userId = props.userId;
    this.regionId = props.regionId;
    this.yearMonth = props.yearMonth;
  }
}
