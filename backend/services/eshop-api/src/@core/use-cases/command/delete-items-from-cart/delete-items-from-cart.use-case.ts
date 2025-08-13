import { Injectable } from "@nestjs/common";
import { DeleteItemsFromCartCommand } from "./delete-items-from-cart.command";
import { classValidatorErrorParser } from "@core/helpers";
import { CommandProps } from "@lib/domain/command.base";
import { CartRepository } from "@core/domain/repository/cart/cart.repository";
import { CannotUpdateFrozenCart } from "@lib/exception";

@Injectable()
export class DeleteItemsFromCartUseCase {
  constructor(private cartRepository: CartRepository) {}

  async execute(
    request: CommandProps<DeleteItemsFromCartCommand>
  ): Promise<boolean> {
    try {
      const query = new DeleteItemsFromCartCommand({ ...request });
      await query.validate();

      const cart = await this.cartRepository.findCartByUserId({
        userId: query.userId,
        regionId: query.regionId,
      });

      if (cart?.getProps()?.isFrozen) {
        throw new CannotUpdateFrozenCart({
          message: "cannot_update_cart",
          metadata: { cart, query },
        });
      }

      if (query?.itemIdArray.length) {
        return this.cartRepository.deleteItemsFromCart({
          itemIdArray: query.itemIdArray,
          cartId: cart.id,
        });
      } else {
        return this.cartRepository.deleteItemsFromCartByCodes({
          itemCodeArray: query.itemCodeArray,
          cartId: cart.id,
        });
      }
    } catch (err) {
      classValidatorErrorParser(err, "delete_items_from_cart_use_case");
    }
  }
}
