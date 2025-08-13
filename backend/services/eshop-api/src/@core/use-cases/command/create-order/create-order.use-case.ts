import { Injectable } from "@nestjs/common";
import { CreateOrderCommand } from "./create-order.command";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import {
  CartRepository,
  OrderMapper,
  OrderRepository,
  StepProgressRepository,
  UsersPersonalPointsRepository,
  WalletRepository,
  WarehouseRepository,
} from "@core/domain/repository";
import { DB } from "@core/db/prisma.service";
import {
  CannotAddStepToCart,
  CannotAddStepToCartBecauseOfProgram,
  CannotCreditTheAmountInWallet,
  CannotDeleteEnoughWarehouseItems,
  CannotUpdateNotExistingCart,
  CannotUseEmptyCart,
} from "@lib/exception";
import { OrderEntity, OrderResponse } from "@core/domain/entity";
import {
  CurrencyVO,
  OrderItemVO,
  OrderStepVO,
  RegionVO,
} from "@core/domain/values-object";
import { OrderStatusVO } from "@core/domain/values-object/order-status/order-status.vo";
import {
  UNPAID_ORDER_STATUS_ID,
  UNPAID_ORDER_STATUS_SLUG,
  WALLET_OPERATION_CREDIT_TYPE_SLUG,
} from "@lib/constants";
import { YearMonth } from "@core/use-cases/helpers";
import { UsersPersonalPointsMapper } from "@core/domain/repository/users-personal-points/users-personal-points.mapper";
import { CancelOrderUseCase } from "../cancel-order/cancel-order.use-case";
import { getDeliveryPriceByRegion } from "@core/domain/entity/order/helpers";
import { ManageFiatAndPoints } from "@core/domain/repository/wallet/helpers";
import { getCurrencyIdByRegionId } from "@core/domain/entity/wallet/helpers";
import { GetUsersStepProgressByDateUseCase } from "../get-users-step-progress/get-users-step-progress.use-case";

const multiply = (x: number, y: number) => Math.imul(x * 100, y * 100) / 10000;

@Injectable()
export class CreateOrderUseCase {
  constructor(
    private prisma: DB,
    private cartRepo: CartRepository,
    private warehouseRepo: WarehouseRepository,
    private walletRepo: WalletRepository,
    private orderRepository: OrderRepository,
    private stepProgressRepo: StepProgressRepository,
    private getStepProgressUC: GetUsersStepProgressByDateUseCase,
    private mapper: OrderMapper,
    private usersPPRepo: UsersPersonalPointsRepository,
    private userPPMapper: UsersPersonalPointsMapper,
    private yearMonth: YearMonth,
    private cancelOrderUC: CancelOrderUseCase,
    private manageFiatAndPoints: ManageFiatAndPoints
  ) {}

  async execute(
    request: QueryProps<CreateOrderCommand>
  ): Promise<OrderResponse> {
    try {
      const query = new CreateOrderCommand({ ...request });
      await query.validate();

      // 1) Проверяем что существует и не пустая корзина
      const cart = await this.cartRepo.findCartByUserId({
        userId: query.userId,
        regionId: query.regionId,
      });

      if (cart === null) {
        throw new CannotUpdateNotExistingCart({
          message: "cannot_create_order_with_not_existing_cart",
          metadata: cart,
        });
      }

      const cartProps = cart.getProps();

      if (!cartProps.cartItems.length) {
        throw new CannotUseEmptyCart({
          message: "cannot_create_order_with_empty_cart",
          metadata: cart,
        });
      }

      const response = await this.prisma.$transaction(async (tx) => {
        let itemQuantityMap = {};
        cartProps?.cartItems?.forEach(({ item: cartItem, quantity }) => {
          itemQuantityMap = {
            ...itemQuantityMap,
            [cartItem.id]: (itemQuantityMap[cartItem.id] || 0) + quantity,
          };
        });
        cartProps?.cartStep?.getProps()?.items.forEach(({ items }) => {
          itemQuantityMap = {
            ...itemQuantityMap,
            [items?.[0]?.itemId]:
              (itemQuantityMap[items?.[0]?.itemId] || 0) + 1,
          };
        });

        let itemsBonusSum = 0;
        const items = cart?.getProps()?.cartItems?.length
          ? cart?.getProps()?.cartItems?.map(({ item, quantity }) => {
              itemsBonusSum += multiply(
                item.getProps()?.personalPoints?.[0]?.personalPoints,
                quantity
              );
              return {
                item_id: item.getProps().id,
                distributor_price: item.getProps().prices[0].distributorPrice,
                retail_price: item.getProps().prices[0].retailPrice,
                bonus: item.getProps()?.personalPoints?.[0]?.personalPoints,
                currency_id: item.getProps().prices[0].currency.id,
                currency_slug: item.getProps().prices[0].currency.slug,
                quantity: quantity,
              };
            })
          : [];

        const yearMonth = this.yearMonth.now();

        let foundActivity = await this.usersPPRepo.findByUserIdAndDate(
          { ...query, yearMonth },
          tx
        );

        if (!foundActivity?.id) {
          const entity = await this.userPPMapper.toEntity({
            ...query,
            id: undefined,
            user_id: query.userId,
            region_id: query.regionId,
            personal_points: 0,
            created_at: undefined,
            year_month: yearMonth,
          });
          foundActivity = await this.usersPPRepo.create(entity, tx);
        }

        const activityThisMonth =
          foundActivity.getProps().personalPoints + itemsBonusSum;

        let step = undefined;

        if (cartProps?.cartStep?.id) {
          // проверяем историю прогресса по шагам
          const stepProgressResponse = await this.getStepProgressUC.execute(
            { ...query, yearMonth: +this.yearMonth.now() },
            tx
          );

          if (!stepProgressResponse.isInProgram) {
            throw new CannotAddStepToCartBecauseOfProgram({
              message: "cannot_add_step_to_cart_user_out_of_programm",
              metadata: { stepProgressResponse },
            });
          }

          if (cartProps?.cartStep?.id !== stepProgressResponse.currentStepId) {
            throw new CannotAddStepToCartBecauseOfProgram({
              message: "cannot_add_step_to_cart_step_out_of_programm",
              metadata: { stepProgressResponse },
            });
          }

          const stepProgressEntity =
            await this.stepProgressRepo.getUsersStepProgress({
              userId: query.userId,
              yearMonth: +this.yearMonth.now(),
              getCurrentStepDetails: true,
            });

          if (stepProgressEntity?.getProps()?.isStepBought) {
            this.cartRepo.deleteStepFromCart(
              { stepId: cartProps?.cartStep?.id, cartId: cart.id },
              tx
            );
            throw new CannotAddStepToCart({
              message: "step-already-bought",
              details: { activityThisMonth, step: cartProps.cartStep },
            });
          }

          const bonusPrice = stepProgressEntity
            ?.getProps()
            .currentStep?.getProps()?.bonusPrice;

          const hasEnoughtPoints = activityThisMonth >= bonusPrice;

          if (!hasEnoughtPoints) {
            // если не достаточно баллов или уже купил шаг до этого, удаляем шаг из корзины
            this.cartRepo.deleteStepFromCart(
              { stepId: cartProps?.cartStep?.id, cartId: cart.id },
              tx
            );
            throw new CannotAddStepToCart({
              message: "not-enough-personal-points-for-step",
              details: { activityThisMonth, step: cartProps.cartStep },
            });
          }

          step = hasEnoughtPoints
            ? {
                id: cartProps.cartStep.id,
                step: cartProps.cartStep.getProps().step,
                code: cartProps.cartStep.getProps().code,
                items: cartProps.cartStep.getProps().items,
                distributor_price:
                  cartProps.cartStep.getProps().prices?.[0]?.distributorPrice,
                retail_price:
                  cartProps.cartStep.getProps().prices?.[0]?.retailPrice,
                currency_id:
                  cartProps.cartStep.getProps().prices[0].currency.id,
              }
            : undefined;

          if (step?.id) {
            stepProgressEntity.setProp({ propName: "isStepDone", value: true });
            stepProgressEntity.setProp({
              propName: "isStepBought",
              value: true,
            });
            await this.stepProgressRepo.update(stepProgressEntity, tx);
          }
        }

        let pointsSum = 0;
        items?.forEach(
          ({ quantity, bonus }) => (pointsSum += multiply(bonus, quantity))
        );

        // рассчет стоимости доставки по баллам

        const deliveryPrice = getDeliveryPriceByRegion({
          amount: query.deliveryPrice,
          pointsSum,
          regionId: query.regionId,
          deliverySlug: query.deliveryTypeSlug,
          sdekTariff: query?.sdekTariff,
        });

        let totalAmount =
          (step?.distributor_price || 0) +
          deliveryPrice -
          (query.decreaseAmountInCurrencyInWallet || 0); // если вычли сумму с кошелька, то вот она в валюте, не в баллах

        let totalAmountWithoutSale =
          (step?.distributor_price || 0) + deliveryPrice;
        items?.forEach(({ distributor_price, quantity }) => {
          totalAmount += multiply(distributor_price, quantity);
          totalAmountWithoutSale += multiply(distributor_price, quantity);
        });

        // 2) уменьшаем кол-во товаров на скок-то там штук на складе
        const combinedItemsObject: Record<string, number> = {};

        items?.forEach(({ quantity, item_id }) => {
          const amount = combinedItemsObject?.[String(item_id)] || 0;
          combinedItemsObject[String(item_id)] = amount + quantity;
        });

        cart
          .getProps()
          ?.cartStep?.getProps()
          ?.items?.forEach(({ items }) => {
            const amount = combinedItemsObject?.[String(items[0].itemId)] || 0;
            combinedItemsObject[String(items[0].itemId)] = amount + 1;
          });

        await this.warehouseRepo.changeWarehouseItemsQuantity(
          {
            items: Object.entries(combinedItemsObject).map(
              ([id, byQuantity]) => ({ id: +id, byQuantity })
            ),
            regionId: query.regionId,
            increseOrDecreaseQuantity: "decrement",
          },
          tx
        );

        // 3) создаем новый заказ и заполняем его товарами из корзины (полученной в шаге 1)

        const region = new RegionVO({ id: query.regionId });
        const currency = new CurrencyVO({
          id: getCurrencyIdByRegionId(query.regionId),
        });

        const orderStatus = new OrderStatusVO({
          id: undefined,
          statusId: UNPAID_ORDER_STATUS_ID,
          statusSlug: UNPAID_ORDER_STATUS_SLUG,
        });

        const orderItemsVo = items?.length
          ? items?.map((item) => new OrderItemVO({ id: undefined, ...item }))
          : [];

        const orderEntity = new OrderEntity({
          props: {
            ...query,
            deliveryPrice,
            yearMonth: this.yearMonth.now(),
            region,
            currency,
            orderStatusId: orderStatus.getAll.statusId,
            orderStatusSlug: orderStatus.getAll.statusSlug,
            orderStatusHistory: [orderStatus],
            totalAmount,
            orderItems: orderItemsVo,
            orderStep: step?.id
              ? new OrderStepVO({
                  ...step,
                  itemsByGroup: step.items?.map((item) => ({
                    group_id: +item.itemGroupId,
                    item_id: item.items[0].itemId,
                  })),
                })
              : undefined,
            createdAt: new Date(),
          },
        });

        const createdOrderEntity = await this.orderRepository.create(
          orderEntity,
          tx
        );

        // 3.1) если есть кошелек - проверяем, что баланса достаточно

        const wallet = await this.walletRepo.findWalletByUserId(
          { ...query, getWalletHistory: true },
          tx
        );

        const amountInCurrency = query?.decreaseAmountInCurrencyInWallet;

        if (amountInCurrency) {
          if (wallet === null) {
            throw new CannotCreditTheAmountInWallet({
              message: "cannot_use_wallet_balance_it_is_zero",
              metadata: { amountInCurrency, wallet },
            });
          } else if (amountInCurrency > totalAmountWithoutSale) {
            throw new CannotCreditTheAmountInWallet({
              message: "cannot_use_wallet_balance_bigger_than_order_amount",
              metadata: { amountInCurrency, totalAmountWithoutSale },
            });
          } else {
            // 3.2) уменьшаем баланс и добавляем баллы
            const newAmountInPoints =
              await this.manageFiatAndPoints.getNewWalletBalance(
                amountInCurrency,
                wallet.getProps().amount,
                getCurrencyIdByRegionId(query.regionId),
                "decrease"
              );
            wallet.setProp({ propName: "amount", value: newAmountInPoints });

            await this.walletRepo.update(wallet, tx);

            // 3.3) создаем валлет хистори запись в кошельке
            const fiatPointsAndRateObj =
              await this.manageFiatAndPoints.getFiatPointsAndRateObj(
                amountInCurrency,
                getCurrencyIdByRegionId(query.regionId)
              );
            const newWalletHistory = await this.walletRepo.createWalletHistory(
              {
                ...fiatPointsAndRateObj,
                currencyId: getCurrencyIdByRegionId(query.regionId),
                walletId: wallet.id,
                details: "order payment #" + createdOrderEntity.id,
                operationType: WALLET_OPERATION_CREDIT_TYPE_SLUG,
              },
              tx
            );

            await this.orderRepository.addWalletHistoryToOrder(
              {
                orderId: createdOrderEntity.id,
                walletHistoryId: newWalletHistory.id,
              },
              tx
            );
          }
        }

        // 4) Очищяем корзину
        await this.cartRepo.clearCart(cart.id, tx);

        const detailedOrder = await this.orderRepository.findById(
          { ...query, orderId: createdOrderEntity.id, isFullOrder: true },
          tx
        );

        if (amountInCurrency) {
          const { fiatPointsRate } =
            await this.manageFiatAndPoints.getFiatPointsAndRateObj(
              amountInCurrency,
              getCurrencyIdByRegionId(query.regionId)
            );
          const isEnough = await this.walletRepo.isEnoughtMoneyOnWallet({
            ...query,
            amount: fiatPointsRate,
          });

          if (!isEnough) {
            throw new CannotCreditTheAmountInWallet({
              message: "cannot_use_wallet_balance",
              metadata: { amountInCurrency },
            });
          }
        }

        const currentWarehouseState =
          await this.warehouseRepo.getWarehouseQuantityByItemIds(
            query.regionId,
            items?.map(({ item_id }) => item_id)
          );

        currentWarehouseState.forEach(({ item_id, quantity }) => {
          if (itemQuantityMap[item_id] > (quantity || 0)) {
            throw new CannotDeleteEnoughWarehouseItems({
              message: "cannot_update_warehouse_items",
              metadata: { currentWarehouseState, items },
            });
          }
        });

        return this.mapper.toResponse(detailedOrder);
      });

      const cancelIfUnpaidTime = 20 * 60 * 1000;
      setTimeout(async () => {
        const order = await this.orderRepository.findById({
          orderId: response.id,
          ...query,
          isFullOrder: false,
        });

        if (order.getProps().orderStatusId === UNPAID_ORDER_STATUS_ID) {
          await this.cancelOrderUC.execute({
            ...query,
            orderUserId: query.userId,
            cancelType: "by_user_unpaid",
            orderId: order.id,
          });
        }
      }, cancelIfUnpaidTime);

      return response;
    } catch (err) {
      classValidatorErrorParser(err, "create_order_use_case");
    }
  }
}
