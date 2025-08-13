import { Injectable } from "@nestjs/common";
import { classValidatorErrorParser } from "@core/helpers";
import { WarehouseRepository } from "@core/domain/repository";
import { WarehouseItemNotAvailable } from "@lib/exception";

type Props = {
  items: { itemId: number; quantity: number }[];
  regionId: number;
};

@Injectable()
export class CheckEnoughWarehouseItems {
  constructor(private warehouseItemRepository: WarehouseRepository) {}

  async execute(request: Props) {
    try {
      const items = [...request.items];

      const availableWarehouseItems =
        await this.warehouseItemRepository.getWarehouseQuantityByItemIds(
          request.regionId,
          items.map(({ itemId }) => itemId)
        );

      const availableQuantityMap = availableWarehouseItems.reduce(
        (acc, { item_id, quantity }) => ({
          ...acc,
          [String(item_id)]: quantity,
        }),
        {}
      );

      items.forEach(({ itemId, quantity }) => {
        const value = availableQuantityMap[String(itemId)];
        if (typeof value === "undefined" || value <= 0 || value < quantity) {
          throw new WarehouseItemNotAvailable({
            message: "not_enough_warehouse_items",
            metadata: { availableWarehouseItems, items },
          });
        }
      });
    } catch (err) {
      classValidatorErrorParser(
        err,
        "check_available_items_props_not_provided"
      );
    }
  }
}
