import { Injectable } from "@nestjs/common";
import { AddStepToCartCommand } from "./add-step-to-cart.command";
import { classValidatorErrorParser } from "@core/helpers";
import { CartRepository } from "@core/domain/repository/cart/cart.repository";
import {
  CannotAddStepToCart,
  CannotAddStepToCartBecauseOfProgram,
  CannotUpdateFrozenCart,
} from "@lib/exception";
import {
  ItemRepository,
  StepProgressRepository,
  StepRepository,
} from "@core/domain/repository";
import { CommandProps } from "@lib/domain/command.base";
import { RegionVO } from "@core/domain/values-object";
import { CartEntity, StepEntity } from "@core/domain/entity";
import { YearMonth } from "@core/use-cases/helpers";
import { GetUsersStepProgressByDateUseCase } from "../get-users-step-progress/get-users-step-progress.use-case";
import { CheckEnoughWarehouseItems } from "@core/use-cases/helpers";

const multiply = (x: number, y: number) => Math.imul(x * 100, y * 100) / 10000;

@Injectable()
export class AddStepToCartUseCase {
  constructor(
    private cartRep: CartRepository,
    private stepRep: StepRepository,
    private itemRepo: ItemRepository,
    private stepProgressRepo: StepProgressRepository,
    private getStepProgressUC: GetUsersStepProgressByDateUseCase,
    private yearMonth: YearMonth,
    private checkEnoughWarehouseItems: CheckEnoughWarehouseItems
  ) {}

  async execute(request: CommandProps<AddStepToCartCommand>) {
    // async execute(request: CommandProps<AddStepToCartCommand>): Promise<boolean> {
    try {
      const query = new AddStepToCartCommand({ ...request });
      await query.validate();

      const cart = await this.cartRep.findCartByUserId({
        userId: query.userId,
        regionId: query.regionId,
      });

      if (cart?.getProps()?.isFrozen) {
        throw new CannotUpdateFrozenCart({
          message: "cannot_update_cart",
          metadata: { cart, query },
        });
      }

      if (cart?.getProps()?.cartStep?.id) {
        throw new CannotAddStepToCart({
          message: "cannot_add_step_to_cart",
          metadata: { cart, query },
        });
      }
      const stepProgressResponse = await this.getStepProgressUC.execute({
        ...query,
        yearMonth: +this.yearMonth.now(),
      });
      if (!stepProgressResponse.isInProgram) {
        throw new CannotAddStepToCartBecauseOfProgram({
          message: "cannot_add_step_to_cart_out_of_programm",
          metadata: { stepProgressResponse },
        });
      }
      const stepProgressEntity =
        await this.stepProgressRepo.getUsersStepProgress({
          userId: query.userId,
          yearMonth: +this.yearMonth.now(),
          getCurrentStepDetails: true,
        });
      // шаг в корзине и шаг по плану - совпадают

      if (stepProgressEntity?.getProps().isStepBought) {
        throw new CannotAddStepToCartBecauseOfProgram({
          message: "cannot_add_step_to_cart_this_step_already_bought",
          metadata: { cart, query },
        });
      }

      const areStepsTheSame = query?.stepId
        ? +stepProgressEntity?.getProps()?.currentStepId === +query?.stepId
        : stepProgressEntity?.getProps()?.currentStep?.getProps()?.code ===
          query?.stepCode;

      if (!areStepsTheSame) {
        throw new CannotAddStepToCartBecauseOfProgram({
          message: "cannot_add_step_to_cart_incorrect_step",
          metadata: {
            stepProgressCurrentStepId:
              stepProgressEntity?.getProps()?.currentStepId,
            stepProgressCurrentStepCode: stepProgressEntity
              ?.getProps()
              ?.currentStep.getProps().code,
            recievedStep: query?.stepId || query?.stepCode,
          },
        });
      }

      const availableStepPrice = stepProgressEntity
        ?.getProps()
        .currentStep?.getProps()?.bonusPrice;

      const usersPersonalPoints = stepProgressEntity
        .getProps()
        ?.usersPersonalPoints?.getProps()?.personalPoints;

      const itemQuantityMap = cart
        ?.getProps()
        ?.cartItems?.reduce(
          (acc, { item, quantity }) => ({ ...acc, [item.id]: quantity }),
          {}
        );

      const cartItemIds = Object.keys(itemQuantityMap).map((id) => +id);
      let pointsInCart = 0;
      cartItemIds?.length
        ? (
            await this.itemRepo.getItemsByFilter({
              ids: cartItemIds,
              regionId: query.regionId,
            })
          ).forEach((item) => {
            pointsInCart += multiply(
              item.getProps()?.personalPoints?.[0]?.personalPoints,
              itemQuantityMap?.[item?.id]
            );
          })
        : [];

      // проверяем возможность добавления по активности и сумме баллов в корзине, больше ли они цены нового шага
      const hasEnoughPoints =
        usersPersonalPoints + pointsInCart >= availableStepPrice;

      if (!hasEnoughPoints) {
        throw new CannotAddStepToCartBecauseOfProgram({
          message: "cannot_add_step_to_cart_not_enough_points",
          metadata: { cart, query },
        });
      }

      if (!stepProgressEntity?.getProps()?.isStepDone) {
        stepProgressEntity.setProp({ propName: "isStepDone", value: true });
        await this.stepProgressRepo.update(stepProgressEntity);
      }

      const stepItemsByGoups: Record<string, string[]> = stepProgressEntity
        .getProps()
        .currentStep.getProps()
        .items.reduce((acc, cur) => {
          return {
            ...acc,
            [String(cur.itemGroupId)]: cur.items.map(
              (stepItem) => stepItem.code
            ),
          };
        }, {});

      Object.entries(query.stepItems).forEach(([groupId, itemCode]) => {
        if (
          stepItemsByGoups?.[groupId]?.filter((code) => code === itemCode)
            ?.length === 0
        ) {
          throw new CannotAddStepToCart({
            message: "cannot_add_step_to_cart_not_in_program",
            metadata: { cart, query },
          });
        }
      });

      const itemIdsAndCodes = await this.itemRepo.findIdsByCodes({
        codes: Object.values(query.stepItems),
        regionId: query.regionId,
      });

      // проверка наличия товаров шага на складе
      await this.checkEnoughWarehouseItems.execute({
        items: itemIdsAndCodes.map(({ id }) => ({ itemId: +id, quantity: 1 })),
        regionId: query.regionId,
      });

      const stepItems: { groupId: number; itemId: number }[] = Object.entries(
        query?.stepItems
      ).reduce((acc, [groupId, itemCode]) => {
        const { id } = itemIdsAndCodes?.filter(
          ({ code }) => itemCode === code
        )[0];
        return [...acc, { groupId: +groupId, itemId: id }];
      }, []);

      let step: StepEntity;

      if (query?.stepId) {
        step = await this.stepRep.findById({
          id: query.stepId,
          regionId: query.regionId,
        });
      } else if (query?.stepCode) {
        step = await this.stepRep.findByCode({
          code: query.stepCode,
          regionId: query.regionId,
        });
      }

      if (step === null || !step.id) {
        throw new CannotAddStepToCart({
          message: "cannot_add_step_to_cart",
          metadata: { cart, query },
        });
      }

      if (cart?.id) {
        return this.cartRep.addStepToCart({
          stepId: step.id,
          cartId: cart.id,
          stepItems,
        });
      } else {
        const region = new RegionVO({ id: query.regionId });
        const newCartEntity = new CartEntity({
          props: { isFrozen: false, region, userId: query.userId },
        });

        const newCart = await this.cartRep.create(newCartEntity);
        if (newCart.id) {
          return this.cartRep.addStepToCart({
            stepId: step.id,
            cartId: cart.id,
            stepItems,
          });
        }
      }
    } catch (err) {
      classValidatorErrorParser(err, "add_step_to_cart_use_case");
    }
  }
}
