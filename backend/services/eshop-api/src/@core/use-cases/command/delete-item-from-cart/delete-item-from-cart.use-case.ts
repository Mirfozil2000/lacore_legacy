import { Injectable } from "@nestjs/common";
import { DeleteItemFromCartCommand } from "./delete-item-from-cart.command";
import { classValidatorErrorParser } from "@core/helpers";
import { CommandProps } from "@lib/domain/command.base";
import { CartRepository } from "@core/domain/repository/cart/cart.repository";
import { CannotUpdateFrozenCart } from "@lib/exception";
import { ItemRepository } from "@core/domain/repository";

@Injectable()
export class DeleteItemFromCartUseCase {
  constructor(
    private cartRepository: CartRepository,
    private itemRepo: ItemRepository
  ) {}

  async execute(
    request: CommandProps<DeleteItemFromCartCommand>
  ): Promise<boolean> {
    try {
      const query = new DeleteItemFromCartCommand({ ...request });
      await query.validate();

      const cart = await this.cartRepository.findCartByUserId({
        userId: query.userId,
        regionId: query.regionId,
      });

      if (cart === null || !cart?.id || cart?.getProps()?.isFrozen) {
        throw new CannotUpdateFrozenCart({
          message: "cannot_update_cart",
          metadata: { cart, query },
        });
      }

      const itemForDelete = await this.itemRepo.findByCode({
        code: query.itemCode,
        regionId: query.regionId,
      });

      const isItemInCart = cart
        .getProps()
        .cartItems?.filter((item) => item.item.id === itemForDelete.id)?.length;

      if (isItemInCart !== 1) return;

      return await this.cartRepository.deleteItemFromCart({
        itemId: itemForDelete.id,
        cartId: cart.id,
      });
    } catch (err) {
      classValidatorErrorParser(err, "delete_item_from_cart_use_case");
    }
  }
}
