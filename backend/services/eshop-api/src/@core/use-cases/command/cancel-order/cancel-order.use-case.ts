import { Injectable } from "@nestjs/common";
import { CancelOrderCommand } from "./cancel-order.command";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import {
  OrderMapper,
  OrderRepository,
  StepProgressRepository,
  UsersPersonalPointsRepository,
  WalletRepository,
  WarehouseRepository,
} from "@core/domain/repository";
import { DB } from "@core/db/prisma.service";
import {
  CANCELED_ORDER_STATUS_ID,
  IN_PROCESS_AT_WAREHOUSE_ORDER_STATUS_ID,
  PAID_ORDER_STATUS_ID,
  SENT_BY_SDEK_ORDER_STATUS_ID,
  UNPAID_ORDER_STATUS_ID,
  WALLET_OPERATION_CREDIT_TYPE_ID,
  WALLET_OPERATION_DEPOSIT_TYPE_SLUG,
} from "@lib/constants";
import { WalletEntity } from "@core/domain/entity";
import { YearMonth } from "@core/use-cases/helpers";
import { getCurrencyIdByRegionId } from "@core/domain/entity/wallet/helpers";
import { ManageFiatAndPoints } from "@core/domain/repository/wallet/helpers";
import {
  CannotCancelOrder,
  CannotCancelOrderFromPrevMonth,
} from "@lib/exception";
const multiply = (x: number, y: number) => Math.imul(x * 100, y * 100) / 10000;

// TODO: проверить, сможет ли админ отменить заказ
@Injectable()
export class CancelOrderUseCase {
  constructor(
    private prisma: DB,
    private orderRepo: OrderRepository,
    private mapper: OrderMapper,
    private walletRepo: WalletRepository,
    private warehouseRepo: WarehouseRepository,
    private usersPPRepo: UsersPersonalPointsRepository,
    private stepProgressRepo: StepProgressRepository,
    private yearMonth: YearMonth,
    private manageFiatAndPoints: ManageFiatAndPoints
  ) {}

  async execute(request: QueryProps<CancelOrderCommand>) {
    try {
      const query = new CancelOrderCommand({ ...request });
      await query.validate();

      // if admin cancel -> getUser by UID -> кто сделал запрос
      // и проверить его user.isAdmin() | user.isWarehouse()

      const order = await this.orderRepo.findById({
        orderId: query.orderId,
        userId: query.orderUserId,
        regionId: query.regionId,
        isFullOrder: true,
      });

      // нельзя отменить заказ, если он не в этом месяце, т.е. если баллы за него посчитаны, и он оплачен
      if (
        order.getProps().yearMonth !== this.yearMonth.now() &&
        order.getProps().orderStatusId !== UNPAID_ORDER_STATUS_ID
      ) {
        throw new CannotCancelOrderFromPrevMonth({
          message: "cant_cancel_order_for_prev_month",
          details: {
            "order.yearMonth": order.getProps().yearMonth,
            "this.yearMonth": this.yearMonth.now(),
          },
        });
      }

      if (
        order.getProps().orderStatusId ===
          IN_PROCESS_AT_WAREHOUSE_ORDER_STATUS_ID ||
        order.getProps().orderStatusId === SENT_BY_SDEK_ORDER_STATUS_ID
      ) {
        throw new CannotCancelOrder({
          message: "order_is_in_process_or_delivery",
          details: {
            "order.yearMonth": order.getProps().yearMonth,
            "this.yearMonth": this.yearMonth.now(),
          },
        });
      }

      return this.prisma.$transaction(async (tx) => {
        // вернуть списанные баллы на кошелек
        const walletHistory =
          await this.walletRepo.findWalletHistoryByUserIdAndFilters(
            {
              userId: order.getProps().userId,
              regionId: query.regionId,
              orderId: order.id,
              ascOrDes: "desc",
            },
            tx
          );

        if (
          walletHistory?.[0]?.getAll.operationId ===
          WALLET_OPERATION_CREDIT_TYPE_ID
        ) {
          const wallet = await this.walletRepo.findWalletByUserId(
            { ...query, getWalletHistory: false },
            tx
          );

          const newAmountInPoints =
            await this.manageFiatAndPoints.getNewWalletBalance(
              walletHistory[0].getAll.fiatAmount,
              wallet.getProps().amount,
              getCurrencyIdByRegionId(query.regionId),
              "increase"
            );
          wallet.setProp({ propName: "amount", value: newAmountInPoints });
          await this.walletRepo.update(wallet, tx);

          const canceledTransaction = await this.walletRepo.createWalletHistory(
            {
              ...walletHistory[0].getAll,
              currencyId: getCurrencyIdByRegionId(query.regionId),
              details: "order canceled before payment #" + order.id,
              operationType: WALLET_OPERATION_DEPOSIT_TYPE_SLUG,
            },
            tx
          );
          await this.orderRepo.addWalletHistoryToOrder(
            { orderId: order.id, walletHistoryId: canceledTransaction.id },
            tx
          );
        }

        // собираем отмененные баллы, чтобы снять с активности
        let itemsBonusSum = 0;

        const combinedItemsObject: Record<string, number> = {};

        order
          .getProps()
          ?.orderItems?.map((vo) => vo.getAll)
          ?.forEach(({ quantity, itemId, bonus }) => {
            itemsBonusSum += multiply(bonus, quantity);
            const amount = combinedItemsObject?.[String(itemId)] || 0;
            combinedItemsObject[String(itemId)] = amount + quantity;
          });

        order
          .getProps()
          ?.orderStep?.getAll?.itemsByGroup.forEach(({ item }) => {
            const amount = combinedItemsObject?.[String(item.id)] || 0;
            combinedItemsObject[String(item.id)] = amount + 1;
          });

        const found = await this.usersPPRepo.findByUserIdAndDate(
          { ...query, ...order.getProps() },
          tx
        );

        if (order.getProps().orderStatusId === PAID_ORDER_STATUS_ID) {
          // отбираем набранные баллы, если отменяем оплаченный заказ (баллы начисляются только после оплаты)
          await this.usersPPRepo.changeExistingPointsInMonth(
            {
              userId: order.getProps().userId,
              regionId: query.regionId,
              yearMonth: found.getProps().yearMonth,
              pointsAmount: itemsBonusSum,
              increseOrDesrease: "decrement",
            },
            tx
          );
        }

        // получаем текщую запись с обновленными баллами
        const stepProgress = await this.stepProgressRepo.getUsersStepProgress(
          { ...query, ...order.getProps(), getCurrentStepDetails: true },
          tx
        );
        const updatedUserPP = stepProgress
          ?.getProps()
          ?.usersPersonalPoints?.getProps()?.personalPoints;
        const bonusPrice = stepProgress
          ?.getProps()
          ?.currentStep?.getProps()?.bonusPrice;

        // если не хватает баллов, отменяем выполнение шага
        if (bonusPrice > updatedUserPP) {
          stepProgress.setProp({ propName: "isStepDone", value: false });
        }

        // если в этом заказе лежит купленный шаг, отменяем его покупку
        if (order?.getProps()?.orderStep?.getAll.id) {
          stepProgress.setProp({ propName: "isStepBought", value: false });
        }

        // если в этом заказе лежит шаг, не доступный в этом месяце, или в заказе нет шага из этого месяца,
        // а так же если отмена заказа меняет isStepDone на false, а шаг был куплен в другом заказе,
        // запрещаем отмену, высылаем сообще о подтверждении отмены 2 !!!!!! заказов
        if (
          stepProgress?.getProps()?.isStepDone === false &&
          stepProgress?.getProps()?.isStepBought === true &&
          stepProgress?.getProps()?.currentStepId !==
            order?.getProps()?.orderStep?.getAll.id
        ) {
          const orderWithStep = await this.orderRepo.findByUserAndStepId({
            stepId: stepProgress.getProps()?.currentStepId,
            userId: query.orderUserId,
            yearMonth: this.yearMonth.now(),
          });

          let code = await this.orderRepo.findApprovalCode({
            user_id: order?.getProps()?.userId,
            order_with_step_id: orderWithStep?.id,
            order_without_step_id: order.id,
            is_used: false,
          });
          if (code === null) {
            code = await this.orderRepo.createCodeToApprove({
              user_id: order?.getProps()?.userId,
              order_with_step_id: orderWithStep?.id,
              order_without_step_id: order.id,
            });
          }

          throw new CannotCancelOrder({
            message: "cannot_cancel_order_will_affect_bought_step",
            details: {
              orderWithOutStepId: order.id,
              orderWithStepId: orderWithStep.id,
              approveCodeId: code.id,
              approveCode: code.code,
            },
          });
        }

        if (Object.values(combinedItemsObject).length) {
          // возвращаем товары и товары из шага
          await this.warehouseRepo.changeWarehouseItemsQuantity(
            {
              items: Object.entries(combinedItemsObject).map(
                ([id, byQuantity]) => ({ id: +id, byQuantity })
              ),
              regionId: query.regionId,
              increseOrDecreaseQuantity: "increment",
            },
            tx
          );
        }

        if (stepProgress !== null) {
          // обновляем прогресс
          await this.stepProgressRepo.update(stepProgress, tx);
        }
        // сменить статус ордер
        order.changeOrderStatus(CANCELED_ORDER_STATUS_ID);

        const canceledOrder = await this.orderRepo.changeStatus(
          {
            userId: order.getProps().userId,
            orderId: order.getProps().id,
            regionId: order.getProps().region.id,
            statusId: order.getProps().orderStatusId,
          },
          tx
        );

        // речекнуть, тот же статус у ордера перед ретерном
        const orderStatus = await this.orderRepo.getCurrentOrderStatusByOrderId(
          { ...query, userId: canceledOrder.getProps().userId }
        );

        if (
          (orderStatus.statusId === UNPAID_ORDER_STATUS_ID &&
            query.cancelType === "by_user_unpaid") ||
          (query.cancelType === "by_system" &&
            orderStatus.statusId === UNPAID_ORDER_STATUS_ID)
        ) {
          // неоплаченный заказ, проблем с отменой нет, все готово
          return this.mapper.toResponse(canceledOrder);
        } else if (
          (orderStatus.statusId === PAID_ORDER_STATUS_ID &&
            query.cancelType === "by_user_unpaid") ||
          (orderStatus.statusId === PAID_ORDER_STATUS_ID &&
            query.cancelType === "by_user_paid")
        ) {
          // оплаченный заказ, отменен юзером, возвращаем деньги на кошелек
          let wallet = await this.walletRepo.findWalletByUserId(
            { ...query, getWalletHistory: false },
            tx
          );

          if (!wallet?.id) {
            const newWalletEntity = new WalletEntity({
              props: { ...order.getProps(), isFrozen: false, amount: 0 },
            });
            wallet = await this.walletRepo.create(newWalletEntity, tx);
          }

          // добавляем деньги на кошелек
          const newAmountInPoints =
            await this.manageFiatAndPoints.getNewWalletBalance(
              canceledOrder.getProps().totalAmount,
              wallet?.getProps()?.amount,
              getCurrencyIdByRegionId(query.regionId),
              "increase"
            );

          wallet.setProp({ propName: "amount", value: newAmountInPoints });

          await this.walletRepo.update(wallet, tx);

          const fiatPointsAndRateObj =
            await this.manageFiatAndPoints.getFiatPointsAndRateObj(
              canceledOrder.getProps().totalAmount,
              getCurrencyIdByRegionId(query.regionId)
            );

          const returnedSumToWallet = await this.walletRepo.createWalletHistory(
            {
              walletId: wallet.id,
              ...fiatPointsAndRateObj,
              currencyId: getCurrencyIdByRegionId(query.regionId),
              details:
                "order canceled after payment, sum returned to wallet #" +
                order.id,
              operationType: WALLET_OPERATION_DEPOSIT_TYPE_SLUG,
            },
            tx
          );
          await this.orderRepo.addWalletHistoryToOrder(
            { orderId: order.id, walletHistoryId: returnedSumToWallet.id },
            tx
          );

          const updatedEntity = await this.orderRepo.findById(
            { ...query, userId: order.getProps().userId, isFullOrder: true },
            tx
          );
          // TODO: потом связать с 1с, тк заказ был оплачен

          return this.mapper.toResponse(updatedEntity);
        } else if (
          (query.cancelType === "by_system" && // если отменен шаг, то возвращаем бабки на кошелек, как с админом
            orderStatus.statusId === PAID_ORDER_STATUS_ID) ||
          (query.cancelType === "by_admin" &&
            orderStatus.statusId === PAID_ORDER_STATUS_ID)
        ) {
          // возвращение суммы заказа на карту, отмена оплаты
          // уточнить, нужно ли в админке показывать не оплаченные заказы
          // TODO: потом связать с 1с, тк заказ был оплачен
        }
        return this.mapper.toResponse(canceledOrder);
      });
    } catch (err) {
      classValidatorErrorParser(err, "cancel_order_use_case");
    }
  }
}
