import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { OrderResponse } from "@core/domain/entity";
import { FindOrderByIdUseCase } from "@core/use-cases/query";
import { PAID_ORDER_STATUS_ID, UNPAID_ORDER_STATUS_ID } from "@lib/constants";
import {
  CancelOrderUseCase,
  ChangeOrderStatusUseCase,
} from "@core/use-cases/command";

export interface FindOrderProps {
  userId: number;
  regionId: number;
  orderId: number;
}
@Injectable()
export class FindOrderModel implements Model<FindOrderProps, OrderResponse> {
  constructor(
    private findOrder: FindOrderByIdUseCase,
    private cancelOrderUC: CancelOrderUseCase,
    private tryChangeToPaid: ChangeOrderStatusUseCase
  ) {}
  public async action(
    params: FindOrderProps,
    headers: RequestHeaders
  ): Promise<OrderResponse> {
    const order = await this.findOrder.execute({ ...headers, ...params });

    if (order.statusId === UNPAID_ORDER_STATUS_ID && order.transactionId) {
      try {
        return this.tryChangeToPaid.execute({
          regionId: params.regionId,
          userId: order.userId,
          orderId: order.id,
          statusId: PAID_ORDER_STATUS_ID,
        });
      } catch (error) {
        const nowMinusTwentyMinutes = new Date().getTime() / 1000 - 20 * 60;
        const createdTime = order.createdAt.getTime() / 1000;
        if (nowMinusTwentyMinutes - createdTime > 0) {
          return this.cancelOrderUC.execute({
            regionId: params.regionId,
            userId: headers.userId,
            orderId: order.id,
            orderUserId: order.userId,
            cancelType: "by_user_unpaid",
          });
        } else {
          return order;
        }
      }
    }

    return order;
  }
  public validate(): void {
    return;
  }
}
