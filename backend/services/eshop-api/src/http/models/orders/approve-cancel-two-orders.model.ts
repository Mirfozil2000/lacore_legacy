import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import {
  CancelOrderUseCase,
  UseApproveCodeUseCase,
} from "@core/use-cases/command";
import { OrderResponse } from "@core/domain/entity";

export interface CancelOrder {
  regionId: number;
  orderWithOutStepId: number;
  orderWithStepId: number;
  approveCodeId: number;
  approveCode: string;
}
@Injectable()
export class ApproveCancelTwoOrdersModel
  implements Model<CancelOrder, OrderResponse>
{
  constructor(
    private useApproveCode: UseApproveCodeUseCase,
    private cancelOrder: CancelOrderUseCase
  ) {}
  public async action(
    params: CancelOrder,
    headers: RequestHeaders
  ): Promise<OrderResponse> {
    await this.cancelOrder.execute({
      orderId: params.orderWithStepId,
      orderUserId: headers.userId,
      userId: headers.userId,
      regionId: params.regionId,
      cancelType: "by_user_unpaid",
    });

    const orderWOStep = await this.cancelOrder.execute({
      orderId: params.orderWithOutStepId,
      orderUserId: headers.userId,
      userId: headers.userId,
      regionId: params.regionId,
      cancelType: "by_user_unpaid",
    });
    await this.useApproveCode.execute({ ...headers, ...params });
    return orderWOStep;
  }
  public validate(): void {
    return;
  }
}
