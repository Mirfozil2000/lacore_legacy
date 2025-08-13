import { Injectable } from "@nestjs/common";
import { ChangeOrderStatusCommand } from "./change-order-status.command";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import {
  OrderMapper,
  OrderRepository,
  UsersPersonalPointsRepository,
} from "@core/domain/repository";
import {
  CannotChangeOrderStatus,
  CannotOperateWithOrder,
} from "@lib/exception";
import { PAID_ORDER_STATUS_ID, UNPAID_ORDER_STATUS_ID } from "@lib/constants";
import { checkIfBankTransactionIsCompleteLink } from "./helpers";

@Injectable()
export class ChangeOrderStatusUseCase {
  constructor(
    private orderRepository: OrderRepository,
    private orderMapper: OrderMapper,
    private usersPPRepo: UsersPersonalPointsRepository
  ) {}

  async execute(request: QueryProps<ChangeOrderStatusCommand>) {
    try {
      const query = new ChangeOrderStatusCommand({ ...request });
      await query.validate();

      let entity = await this.orderRepository.findById({
        ...query,
        isFullOrder: true,
      });

      if (entity === null) {
        throw new CannotOperateWithOrder({ message: "order_doesnt_exist" });
      }

      if (
        query.statusId === PAID_ORDER_STATUS_ID &&
        entity.getProps().orderStatusId === UNPAID_ORDER_STATUS_ID
      ) {
        if (query?.transactionId && !entity.getProps().transactionId) {
          entity = await this.orderRepository.update(
            entity,
            null,
            query?.transactionId
          );
        }

        const link = checkIfBankTransactionIsCompleteLink(
          entity.getProps().transactionId
        );

        const bankResponseJson = await fetch(link);
        const bankResponse = await bankResponseJson.json();

        if (
          bankResponse.message === "Неверный идентификатор транзакции" &&
          bankResponse.status === "error"
        ) {
          throw new CannotChangeOrderStatus({
            message: "transaction_not_valid_contact_us",
            details: { bankResponse },
          });
        }

        if (bankResponse?.transaction?.state === "COMPLETE") {
          let itemsBonusSum = 0;
          entity?.getProps()?.orderItems?.map((itemVO) => {
            itemsBonusSum += itemVO.getPointsSum;
          });
          await this.usersPPRepo.changeExistingPointsInMonth({
            ...query,
            yearMonth: entity.getProps().yearMonth,
            pointsAmount: itemsBonusSum,
            increseOrDesrease: "increment",
          });
        }
      } else if (
        query.statusId === PAID_ORDER_STATUS_ID &&
        !entity.getProps().transactionId
      ) {
        throw new CannotChangeOrderStatus({
          message: "transaction_id_not_provided",
        });
      }

      // TODO: связать с 1с
      // при оплате меняется количество товаров на складе
      // и формируется счет в системе
      entity.changeOrderStatus(query.statusId);

      const newEntity = await this.orderRepository.changeStatus({
        orderId: entity.getProps().id,
        userId: entity.getProps().userId,
        regionId: entity.getProps().region.id,
        statusId: entity.getProps().orderStatusId,
      });

      return this.orderMapper.toResponse(newEntity);
    } catch (err) {
      classValidatorErrorParser(err, "change_order_status_use_case");
    }
  }
}
