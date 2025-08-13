import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { CancelOrderUseCase } from "@core/use-cases/command";
import {
  CANCELED_ORDER_STATUS_ID,
  PAID_ORDER_STATUS_ID,
  UNPAID_ORDER_STATUS_ID,
} from "@lib/constants";
import { GetOrderStatusByOrderIdUseCase } from "@core/use-cases/query";
import { OrderResponse } from "@core/domain/entity";
import { CannotCancelOrder } from "@lib/exception";

export interface CancelOrder {
  userId: number;
  orderUserId: number;
  regionId: number;
  orderId: number;
  isAdmin?: boolean;
}
@Injectable()
export class CancelOrderModel implements Model<CancelOrder, OrderResponse> {
  constructor(
    private cancelOrder: CancelOrderUseCase,
    private getOrderStatusGyOrderId: GetOrderStatusByOrderIdUseCase
  ) {}
  public async action(
    params: CancelOrder,
    headers: RequestHeaders
  ): Promise<OrderResponse> {
    const orderStatus = await this.getOrderStatusGyOrderId.execute({
      ...params,
      ...headers,
    });

    if (orderStatus.statusId === UNPAID_ORDER_STATUS_ID) {
      return await this.cancelOrder.execute({
        ...params,
        ...headers,
        cancelType: "by_user_unpaid",
      });
    } else if (orderStatus.statusId === PAID_ORDER_STATUS_ID) {
      return await this.cancelOrder.execute({
        ...headers,
        ...params,
        cancelType: "by_user_paid",
      });
    } else if (params.isAdmin) {
      return await this.cancelOrder.execute({
        ...headers,
        ...params,
        cancelType: "by_admin",
      });
    } else if (orderStatus.statusId === CANCELED_ORDER_STATUS_ID) {
      throw new CannotCancelOrder({
        message: "order-is-already-canceled",
        details: { params, orderStatus },
      });
    }
  }
  public validate(): void {
    return;
  }
}
