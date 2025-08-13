import { Command, CommandProps } from "@lib/domain/command.base";
import { IsNumber, IsString } from "class-validator";

export class UseApproveCodeCommand extends Command {
  @IsNumber()
  userId: number;

  @IsNumber()
  orderWithOutStepId: number;

  @IsNumber()
  orderWithStepId: number;

  @IsNumber()
  approveCodeId: number;

  @IsString()
  approveCode: string;

  constructor(props: CommandProps<UseApproveCodeCommand>) {
    super(props);

    this.userId = props.userId;
    this.orderWithOutStepId = props.orderWithOutStepId;
    this.orderWithStepId = props.orderWithStepId;
    this.approveCodeId = props.approveCodeId;
    this.approveCode = props.approveCode;
  }
}
