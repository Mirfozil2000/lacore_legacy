import { Command, CommandProps } from "@lib/domain/command.base";
import { IsNumber } from "class-validator";

export class AddToUsersPersonalPointsCommand extends Command {
  @IsNumber()
  userId: number;

  @IsNumber()
  regionId: number;

  @IsNumber()
  yearMonth: number;

  @IsNumber()
  pointsAmount: number;

  constructor(props: CommandProps<AddToUsersPersonalPointsCommand>) {
    super(props);

    this.userId = props.userId;
    this.regionId = props.regionId;
    this.yearMonth = props.yearMonth;
    this.pointsAmount = props.pointsAmount;
  }
}
