import { RepositoryBase, Transact } from "@lib/domain/repository.base";
import { Injectable } from "@nestjs/common";
import {
  CannotCreateEntityException,
  CannotDeleteEnoughWarehouseItems,
  CannotUpdateEntityException,
} from "@lib/exception";
import { DB } from "@core/db/prisma.service";
import { ItemEntity } from "@core/domain/entity";

@Injectable()
export class WarehouseRepository implements RepositoryBase<ItemEntity> {
  constructor(private prisma: DB) {}

  public async create(): Promise<ItemEntity> {
    throw new CannotCreateEntityException({
      message: "cannot_create_warehouseleItem",
    });
  }

  public async update(): Promise<ItemEntity> {
    throw new CannotUpdateEntityException({
      message: "cannot_update_warehouseleItem",
    });
  }

  public async getWarehouseQuantityByItemIds(
    regionId: number,
    itemIds: number[],
    tx?: Transact
  ): Promise<{ item_id: number; quantity: number }[]> {
    return (tx || this.prisma).warehouseItems.findMany({
      where: {
        item_id: { in: itemIds },
        region_id: regionId,
        Item: {
          ItemsPrices: { some: { region_id: regionId, available: true } },
        },
      },
      select: { item_id: true, quantity: true },
    });
  }

  public async changeWarehouseItemsQuantity(
    {
      items,
      regionId,
      increseOrDecreaseQuantity,
    }: {
      items: {
        id: number;
        byQuantity: number;
      }[];
      regionId: number;
      increseOrDecreaseQuantity: "decrement" | "increment";
    },
    tx?: Transact
  ): Promise<boolean> {
    async function transactionFunc(txArg?: Transact | DB) {
      for (let indx = 0; indx < items.length; indx++) {
        const { id, byQuantity } = items[indx];

        const itemWithDecreasedSomeQuantity = await txArg.warehouseItems.update(
          {
            where: {
              warehouseItemtemByItemIdAndRegionId: {
                item_id: id,
                region_id: regionId,
              },
            },
            data: { quantity: { [increseOrDecreaseQuantity]: byQuantity } },
          }
        );

        if (itemWithDecreasedSomeQuantity.quantity < 0) {
          throw new CannotDeleteEnoughWarehouseItems({
            message: "cannot_update_warehouse_items",
            metadata: { items },
          });
        }
      }

      return true;
    }
    if (tx) {
      return transactionFunc(tx);
    } else {
      return this.prisma.$transaction(async (tx) => {
        return transactionFunc(tx);
      });
    }
  }
}
