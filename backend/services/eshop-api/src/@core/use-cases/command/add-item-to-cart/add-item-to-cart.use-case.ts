import { Injectable } from "@nestjs/common";
import { AddItemToCartCommand } from "./add-item-to-cart.command";
import { classValidatorErrorParser } from "@core/helpers";
import { CartRepository } from "@core/domain/repository/cart/cart.repository";
import { CannotAddItemToCart, CannotUpdateFrozenCart } from "@lib/exception";
import { CheckEnoughWarehouseItems } from "@core/use-cases/query";
import { ItemRepository } from "@core/domain/repository";
import { CommandProps } from "@lib/domain/command.base";
import { CartEntity } from "@core/domain/entity";
import { RegionVO } from "@core/domain/values-object";

@Injectable()
export class AddItemToCartUseCase {
  constructor(
    private itemRepo: ItemRepository,
    private cartRepository: CartRepository,
    private checkEnoughWarehouseItemsByQuantityAndRegion: CheckEnoughWarehouseItems
  ) {}

  async execute(request: CommandProps<AddItemToCartCommand>): Promise<boolean> {
    try {
      const query = new AddItemToCartCommand({ ...request });
      await query.validate();

      const cart = await this.cartRepository.findCartByUserId({
        userId: query.userId,
        regionId: query.regionId,
        isFullCart: true,
      });

      if (cart?.getProps()?.isFrozen) {
        throw new CannotUpdateFrozenCart({
          message: "cannot_update_cart",
          metadata: { cart, query },
        });
      }

      const item = await this.itemRepo.findByCode({
        code: query.itemCode,
        regionId: query.regionId,
      });

      if (item === null) {
        throw new CannotAddItemToCart({
          message: "item_code_doesnt_exist",
          metadata: { query },
        });
      }

      const itemQuantityInCart = cart
        ? cart
            .getProps()
            ?.cartItems?.find(({ item: cartItem }) => cartItem.id === item.id)
            ?.quantity
        : 0;

      await this.checkEnoughWarehouseItemsByQuantityAndRegion.execute({
        items: [{ itemId: item.id, quantity: itemQuantityInCart + 1 }],
        regionId: query.regionId,
      });

      if (cart?.id) {
        return this.cartRepository.addItemToCart({
          itemId: item.id,
          cartId: cart.id,
        });
      } else {
        const region = new RegionVO({ id: query.regionId });
        const newCartEntity = new CartEntity({
          props: { isFrozen: false, region, userId: query.userId },
        });

        const newCart = await this.cartRepository.create(newCartEntity);

        if (newCart?.id) {
          return this.cartRepository.addItemToCart({
            itemId: item?.id,
            cartId: newCart?.id,
          });
        }
      }
    } catch (err) {
      classValidatorErrorParser(err, "add_item_to_cart_use_case");
    }
  }
}
