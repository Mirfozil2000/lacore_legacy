import { Injectable } from "@nestjs/common";
import { UpdateCartCommand } from "./update-cart.command";
import { classValidatorErrorParser } from "@core/helpers";
import { CommandProps } from "@lib/domain/command.base";
import { CartEntity, CartResponse } from "@core/domain/entity";
import { CartRepository } from "@core/domain/repository/cart/cart.repository";
import { CartMapper } from "@core/domain/repository/cart/cart.mapper";
import { RegionVO } from "@core/domain/values-object";

@Injectable()
export class UpdateCartUseCase {
  constructor(
    private cartRepository: CartRepository,
    private cartMapper: CartMapper
  ) {}

  async execute(
    request: CommandProps<UpdateCartCommand>
  ): Promise<CartResponse | null> {
    try {
      const query = new UpdateCartCommand({ ...request });
      await query.validate();

      const cart = await this.cartRepository.findCartByUserId({
        userId: query.userId,
        regionId: query.regionId,
      });

      if (cart === null) return null;

      const cartEntity = CartEntity.create({
        id: cart.id,
        userId: query.userId,
        region: new RegionVO({ id: query.regionId }),
        isFrozen: query.isFrozen,
      });

      const newCartEntity = await this.cartRepository.update(cartEntity);

      return this.cartMapper.toResponse(newCartEntity);
    } catch (err) {
      classValidatorErrorParser(err, "update_cart_use_case");
    }
  }
}
