import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { OrderResponse } from "@core/domain/entity";
import { FindOrdersByFiltersUseCase } from "@core/use-cases/query";
import { UNPAID_ORDER_STATUS_ID } from "@lib/constants";
import { CancelOrderUseCase } from "@core/use-cases/command";

export interface FindOrdersProps {
  userId: number;
  regionId: number;
  offset?: number;
  limit?: number;
  fromDate?: number;
  toDate?: number;
}
@Injectable()
export class FindOrdersByFiltersModel
  implements Model<FindOrdersProps, { orders: OrderResponse[] }>
{
  constructor(
    private findOrders: FindOrdersByFiltersUseCase,
    private cancelOrderUC: CancelOrderUseCase
  ) {}
  public async action(
    params: FindOrdersProps,
    headers: RequestHeaders
  ): Promise<{ orders: OrderResponse[]; total: number }> {
    const orders = await this.findOrders.execute({ ...headers, ...params });

    const ordersToCancel = [];

    orders.orders.forEach((order) => {
      if (order.statusId === UNPAID_ORDER_STATUS_ID) {
        const nowMinusTwentyMinutes = new Date().getTime() / 1000 - 20 * 60;
        const createdTime = order.createdAt.getTime() / 1000;
        if (nowMinusTwentyMinutes - createdTime > 0) {
          ordersToCancel.push(order.id);
        }
      }
    });

    if (ordersToCancel.length) {
      await Promise.all(
        ordersToCancel.map((orderId) => {
          return this.cancelOrderUC.execute({
            ...headers,
            ...params,
            orderUserId: headers.userId,
            cancelType: "by_user_unpaid",
            orderId,
          });
        })
      );

      return this.findOrders.execute({ ...headers, ...params });
    }
    return orders;
  }
  public validate(): void {
    return;
  }
}
