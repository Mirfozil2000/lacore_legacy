import { Command, CommandProps } from "@lib/domain/command.base";
import { IsNumber, IsString } from "class-validator";

export class CancelOrderCommand extends Command {
  @IsNumber()
  userId: number;

  @IsNumber()
  regionId: number;

  @IsNumber()
  orderId: number;

  @IsNumber()
  // с фронта в params!
  orderUserId: number;

  @IsString()
  cancelType: "by_user_unpaid" | "by_user_paid" | "by_admin" | "by_system";

  constructor(props: CommandProps<CancelOrderCommand>) {
    super(props);

    this.userId = props.userId;
    this.orderUserId = props.orderUserId;
    this.regionId = props.regionId;
    this.orderId = props.orderId;
    this.cancelType = props.cancelType;
  }
}
