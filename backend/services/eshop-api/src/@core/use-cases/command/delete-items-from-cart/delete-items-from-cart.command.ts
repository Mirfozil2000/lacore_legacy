import { Command, CommandProps } from "@lib/domain/command.base";
import { ArgumentNotProvidedException } from "@lib/exception";
import { IsArray, IsNumber, IsOptional } from "class-validator";

export class DeleteItemsFromCartCommand extends Command {
  @IsNumber()
  userId: number;

  @IsArray()
  itemIdArray?: number[];

  @IsArray()
  itemCodeArray?: string[];

  @IsNumber()
  regionId: number;

  constructor(props: CommandProps<DeleteItemsFromCartCommand>) {
    super(props);

    this.userId = props.userId;
    this.itemIdArray = props?.itemIdArray || [];
    this.itemCodeArray = props?.itemCodeArray || [];
    this.regionId = props.regionId;

    if (this.itemIdArray.length === 0 && this.itemCodeArray.length === 0) {
      throw new ArgumentNotProvidedException({
        message: "no_item_indexes_provided",
      });
    }
  }
}
