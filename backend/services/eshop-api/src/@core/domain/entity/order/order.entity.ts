import { Entity } from "@lib/domain/entity.base";
import type { OrderEntityProps } from "./order.types";
import {
  ArgumentInvalidException,
  CannotChangeOrderStatus,
} from "@lib/exception";
import { isValidPhoneNumber } from "@core/helpers";
import {
  CANCELED_ORDER_STATUS_ID,
  IN_PROCESS_AT_WAREHOUSE_ORDER_STATUS_ID,
  PAID_ORDER_STATUS_ID,
  SENT_BY_SDEK_ORDER_STATUS_ID,
  UNPAID_ORDER_STATUS_ID,
} from "@lib/constants";
import { StatusVO } from "@core/domain/values-object";
/* Домен сущности Заказа */
export class OrderEntity extends Entity<OrderEntityProps> {
  static create(props: OrderEntityProps) {
    return new OrderEntity({
      id: undefined, // базковый id, пока его не знаем
      props: {
        userId: props.userId,
        region: props.region,
        currency: props.currency,
        deliveryTypeSlug: props.deliveryTypeSlug,
        deliveryPrice: props.deliveryPrice,
        deliveryAdress: props.deliveryAdress,
        recepientSurname: props.recepientSurname,
        recepientMiddlename: props.recepientMiddlename,
        recepientName: props.recepientName,
        recepientPhonenumber: props.recepientPhonenumber,
        yearMonth: props.yearMonth,
        orderItems: props?.orderItems,
        orderStep: props?.orderStep,
        orderStatusId: props.orderStatusId,
        orderStatusSlug: props.orderStatusSlug,
        orderStatusHistory: props?.orderStatusHistory,
        totalAmount: props.totalAmount,
        orderWalletHistory: props?.orderWalletHistory,
        createdAt: props.createdAt,
        transactionId: props?.transactionId,
      },
    });
  }

  changeOrderStatus(statusId: number) {
    if (
      (this.getProps().orderStatusId === UNPAID_ORDER_STATUS_ID && // оплачиваем
        statusId === PAID_ORDER_STATUS_ID) ||
      (this.getProps().orderStatusId === PAID_ORDER_STATUS_ID && // оплатили, отправляем на сборку
        statusId === IN_PROCESS_AT_WAREHOUSE_ORDER_STATUS_ID) ||
      (this.getProps().orderStatusId === // собрали, отправили в доставку
        IN_PROCESS_AT_WAREHOUSE_ORDER_STATUS_ID &&
        statusId === SENT_BY_SDEK_ORDER_STATUS_ID) ||
      (statusId === CANCELED_ORDER_STATUS_ID && // отменяем не оплаченный заказ
        this.getProps().orderStatusId === UNPAID_ORDER_STATUS_ID) ||
      (statusId === CANCELED_ORDER_STATUS_ID && // отменяем оплаченный заказ
        this.getProps().orderStatusId === PAID_ORDER_STATUS_ID) ||
      (statusId === CANCELED_ORDER_STATUS_ID && // отменяем оплаченный заказ в сборке (в основном, со стороны склада)
        this.getProps().orderStatusId ===
          IN_PROCESS_AT_WAREHOUSE_ORDER_STATUS_ID)
    ) {
      const status = new StatusVO({ id: statusId });
      this.setProp({ propName: "orderStatusId", value: status.getAll.id });
      this.setProp({ propName: "orderStatusSlug", value: status.getAll.slug });
      return this;
    } else {
      throw new CannotChangeOrderStatus({
        message: "status_not_available_for_this_order",
        details: {
          thisEntityId: this.id,
          thisEntityStatus: this.getProps().orderStatusId,
          statusId,
        },
      });
    }
  }

  /**
   * Валидация заказа
   * только синхронные проверки
   * хотим, чтоб кривой заказ не смог создаться
   * и попасть в базку
   */
  protected validate(): void {
    // хелпер для проверки свойств сущности
    const checkProp = (
      prop: any,
      name: string,
      validator: (value: any) => boolean
    ) => {
      if (!validator(prop)) {
        throw new ArgumentInvalidException({
          message: `entity_${name}_not_valid`,
        });
      }
    };
    // проверяем свойства

    checkProp(
      this.props.recepientPhonenumber,
      "recepientPhonenumber",
      isValidPhoneNumber
    );

    const requiredProps = [
      "deliveryTypeSlug",
      "deliveryPrice",
      "deliveryAdress",
      "recepientSurname",
      "recepientMiddlename",
      "recepientName",
      "recepientPhonenumber",
    ];
    for (const prop of requiredProps) {
      checkProp(this.props[prop], prop, (value) => Boolean(value));
    }
  }
}
