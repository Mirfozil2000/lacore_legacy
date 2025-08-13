import { Injectable } from "@nestjs/common";
import { DeleteStepFromCartCommand } from "./delete-step-from-cart.command";
import { classValidatorErrorParser } from "@core/helpers";
import { CommandProps } from "@lib/domain/command.base";
import { CartRepository } from "@core/domain/repository/cart/cart.repository";
import { CannotUpdateFrozenCart } from "@lib/exception";

@Injectable()
export class DeleteStepFromCartUseCase {
  constructor(private cartRepository: CartRepository) {}

  async execute(
    request: CommandProps<DeleteStepFromCartCommand>
  ): Promise<boolean> {
    try {
      const query = new DeleteStepFromCartCommand({ ...request });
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

      if (query?.stepId) {
        return this.cartRepository.deleteStepFromCart({
          stepId: query.stepId,
          cartId: cart.id,
        });
      } else {
        return this.cartRepository.deleteStepFromCartByCode({
          stepCode: query.stepCode,
          cartId: cart.id,
        });
      }
    } catch (err) {
      classValidatorErrorParser(err, "delete_step_from_cart_use_case");
    }
  }
}
