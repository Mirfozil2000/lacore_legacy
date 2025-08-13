import { Injectable } from "@nestjs/common";
import { FindCartByUserIdQuery } from "./find-cart-by-user-id.query";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import { CartResponse } from "@core/domain/entity";
import { CartRepository } from "@core/domain/repository/cart/cart.repository";
import { CartMapper } from "@core/domain/repository/cart/cart.mapper";
import { StepProgressRepository } from "@core/domain/repository";
import { YearMonth } from "@core/use-cases/helpers";

@Injectable()
export class FindCartByUserIdUseCase {
  constructor(
    private cartRepository: CartRepository,
    private cartMapper: CartMapper,
    private stepProgressRepo: StepProgressRepository,
    private yearMonth: YearMonth
  ) {}

  async execute(
    request: QueryProps<FindCartByUserIdQuery>
  ): Promise<CartResponse | null> {
    try {
      const query = new FindCartByUserIdQuery({ ...request });
      await query.validate();

      const cartEntity = await this.cartRepository.findCartByUserId({
        ...query,
      });

      if (cartEntity === null) return null;

      const cart = this.cartMapper.toResponse(cartEntity);

      if (!cart?.items?.length && !cart?.step) return null;
      let cartCount = cart.cartCount;

      if (cart?.step?.id) {
        const stepProgressEntity =
          await this.stepProgressRepo.getUsersStepProgress({
            userId: query.userId,
            yearMonth: +this.yearMonth.now(),
            getCurrentStepDetails: true,
          });

        const userPoints = stepProgressEntity
          .getProps()
          .usersPersonalPoints.getProps().personalPoints;

        if (
          // если чел не в программе
          !stepProgressEntity.getProps().isInProgram ||
          // или шаг куплен
          stepProgressEntity.getProps().isStepBought ||
          // или на потенциальную покупку шага не хватает баллов
          stepProgressEntity.getProps().currentStep?.getProps().bonusPrice >
            cart.cartPoints + userPoints ||
          // шаг в корзине не является доступным на данном этапе
          cart?.step?.id !== stepProgressEntity.getProps().currentStepId
        ) {
          await this.cartRepository.deleteStepFromCart({
            stepId: +cart?.step?.id,
            cartId: cart.id,
          });
          cartCount -= 1;
        }
      }

      return { ...cart, cartCount };
    } catch (err) {
      classValidatorErrorParser(err, "find_cart_by_user_id_use_case");
    }
  }
}
