import { Command, CommandProps } from "@lib/domain/command.base";
import { IsBoolean, IsNumber } from "class-validator";

export class UpdateCartCommand extends Command {
  @IsNumber()
  userId: number;

  @IsBoolean()
  isFrozen: boolean;

  @IsNumber()
  regionId: number;

  constructor(props: CommandProps<UpdateCartCommand>) {
    super(props);

    this.userId = props.userId;
    this.isFrozen = props.isFrozen;
    this.regionId = props.regionId;
  }
}
