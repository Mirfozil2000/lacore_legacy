import { RepositoryBase, Transact } from "@lib/domain/repository.base";
import { Injectable } from "@nestjs/common";
import { Guard } from "@lib/guard";
import {
  CannotCreateEntityException,
  CannotUpdateEntityException,
} from "@lib/exception";
import { DB } from "@core/db/prisma.service";
import { CartEntity } from "@core/domain/entity";
import { CartMapper } from "./cart.mapper";
import { CartDbRecordType } from "./cart.mapper-types";

@Injectable()
export class CartRepository implements RepositoryBase<CartEntity> {
  constructor(private prisma: DB, private mapper: CartMapper) {}

  public async create(entity: CartEntity, tx?: Transact): Promise<CartEntity> {
    const dbObject = this.mapper.toDatabase(entity);

    const createdCart = await (tx || this.prisma).cart.create({
      data: { user_id: dbObject.user_id, region_id: dbObject.region_id },
    });

    if (createdCart && !Guard.isEmpty(createdCart)) {
      return this.mapper.toEntity(createdCart);
    }

    throw new CannotCreateEntityException({
      message: "cannot_create_cart",
      metadata: dbObject,
    });
  }

  public async update(entity: CartEntity, tx?: Transact): Promise<CartEntity> {
    const dbObject = this.mapper.toDatabase(entity);

    const result = await (tx || this.prisma).cart.update({
      where: { id: dbObject.id },
      data: { is_frozen: dbObject.is_frozen }, // обновляется только фриз не фриз
    });

    if (result && !Guard.isEmpty(result)) {
      return this.mapper.toEntity(result);
    }

    throw new CannotUpdateEntityException({
      message: "cannot_update_cart",
      metadata: dbObject,
    });
  }

  public async findCartByUserId(
    {
      userId,
      regionId,
      isFullCart = true,
    }: {
      userId: number;
      regionId: number;
      isFullCart?: boolean;
    },
    tx?: Transact
  ): Promise<CartEntity | null> {
    const result: CartDbRecordType = await (tx || this.prisma).cart.findUnique({
      where: {
        cartByUserIdAndRegionId: { user_id: userId, region_id: regionId },
      },
      select: {
        id: true,
        user_id: true,
        is_frozen: true,
        region_id: true,
        CartItems: isFullCart
          ? {
              include: {
                Item: {
                  include: { ItemsPrices: true, ItemsPersonalPoints: true },
                },
              },
            }
          : false,
        CartStep: isFullCart
          ? {
              include: {
                Step: { include: { StepsPrices: true } },
                CartStepItemsByGroups: {
                  include: { Item: { include: { Catalog: true } } },
                },
              },
            }
          : false,
      },
    });

    if (!result || Guard.isEmpty(result)) {
      return null;
    }

    return await this.mapper.toEntity(result);
  }

  public async addItemToCart(
    {
      itemId,
      cartId,
    }: {
      itemId: number;
      cartId: number;
    },
    tx?: Transact
  ): Promise<boolean> {
    const res = await (tx || this.prisma).cartItems.create({
      data: { cart_id: cartId, item_id: itemId },
    });
    return Boolean(res.item_id);
  }

  public async addStepToCart(
    {
      stepId,
      cartId,
      stepItems,
    }: {
      stepId: number;
      cartId: number;
      stepItems: { groupId: number; itemId: number }[];
    },
    tx?: Transact
  ): Promise<boolean> {
    const res = await (tx || this.prisma).cartStep.create({
      data: {
        cart_id: cartId,
        step_id: stepId,
        CartStepItemsByGroups: {
          createMany: {
            data: stepItems.map(({ groupId, itemId }) => ({
              group_id: groupId,
              item_id: itemId,
            })),
          },
        },
      },
    });

    return Boolean(res.step_id);
  }

  public async deleteItemFromCart(
    {
      itemId,
      cartId,
    }: {
      itemId: number;
      cartId: number;
    },
    tx?: Transact
  ): Promise<boolean> {
    const where = await (tx || this.prisma).cartItems.findFirst({
      where: { cart_id: cartId, item_id: itemId },
    });
    const res = await (tx || this.prisma).cartItems.delete({ where });
    return Boolean(res.item_id);
  }

  public async deleteItemsFromCart(
    {
      itemIdArray,
      cartId,
    }: {
      itemIdArray: number[];
      cartId: number;
    },
    tx?: Transact
  ): Promise<boolean> {
    const res = await (tx || this.prisma).cartItems.deleteMany({
      where: {
        cart_id: cartId,
        item_id: { in: itemIdArray },
      },
    });
    return Boolean(res.count);
  }

  public async deleteItemsFromCartByCodes({
    itemCodeArray,
    cartId,
  }: {
    itemCodeArray?: string[];
    cartId: number;
  }): Promise<boolean> {
    const res = await this.prisma.cartItems.deleteMany({
      where: {
        cart_id: cartId,
        Item: { code: { in: itemCodeArray } },
      },
    });
    return Boolean(res.count);
  }

  public async deleteStepFromCart(
    {
      stepId,
      cartId,
    }: {
      stepId: number;
      cartId: number;
    },
    tx?: Transact
  ): Promise<boolean> {
    const res = await (tx || this.prisma).cartStep.deleteMany({
      where: { cart_id: cartId, step_id: stepId },
    });
    return Boolean(res.count);
  }

  public async deleteStepFromCartByCode({
    stepCode,
    cartId,
  }: {
    stepCode: string;
    cartId: number;
  }): Promise<boolean> {
    const res = await this.prisma.cartStep.deleteMany({
      where: {
        cart_id: cartId,
        Step: { code: stepCode },
      },
    });
    return Boolean(res.count);
  }

  public async clearCart(cartId: number, tx?: Transact) {
    await (tx || this.prisma).cartStep.deleteMany({
      where: { cart_id: cartId },
    });
    await (tx || this.prisma).cartItems.deleteMany({
      where: { cart_id: cartId },
    });
  }
}
