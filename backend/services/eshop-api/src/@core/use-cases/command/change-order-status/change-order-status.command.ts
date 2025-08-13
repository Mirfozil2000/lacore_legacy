import { Command, CommandProps } from "@lib/domain/command.base";
import { IsNumber, IsOptional, IsString } from "class-validator";

export class ChangeOrderStatusCommand extends Command {
  @IsNumber()
  userId: number;

  @IsNumber()
  regionId: number;

  @IsNumber()
  orderId: number;

  @IsNumber()
  statusId: number;

  @IsOptional()
  @IsString()
  transactionId?: string;

  constructor(props: CommandProps<ChangeOrderStatusCommand>) {
    super(props);

    this.userId = props.userId;
    this.regionId = props.regionId;
    this.orderId = props.orderId;
    this.transactionId = props.transactionId;
    this.statusId = props.statusId;
  }
}
