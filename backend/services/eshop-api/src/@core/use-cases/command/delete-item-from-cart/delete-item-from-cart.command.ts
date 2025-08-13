import { Command, CommandProps } from "@lib/domain/command.base";
import { IsNumber, IsString } from "class-validator";

export class DeleteItemFromCartCommand extends Command {
  @IsNumber()
  userId: number;

  @IsString()
  itemCode: string;

  @IsNumber()
  regionId: number;

  constructor(props: CommandProps<DeleteItemFromCartCommand>) {
    super(props);

    this.userId = props.userId;
    this.itemCode = props.itemCode;
    this.regionId = props.regionId;
  }
}
