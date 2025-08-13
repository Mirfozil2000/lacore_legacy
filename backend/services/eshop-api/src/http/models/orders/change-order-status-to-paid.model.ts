import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { ChangeOrderStatusUseCase } from "@core/use-cases/command";
import { PAID_ORDER_STATUS_ID } from "@lib/constants";
import { OrderResponse } from "@core/domain/entity";

interface ChangeOrderStatus {
  userId: number;
  regionId: number;
  orderId: number;
  transactionId: string;
}

@Injectable()
export class ChangeOrderStatusToPaidModel
  implements Model<ChangeOrderStatus, OrderResponse>
{
  constructor(private changeStatus: ChangeOrderStatusUseCase) {}
  public async action(
    params: ChangeOrderStatus,
    headers: RequestHeaders
  ): Promise<OrderResponse> {
    return this.changeStatus.execute({
      ...headers,
      ...params,
      statusId: PAID_ORDER_STATUS_ID,
    });
  }
  public validate(): void {
    return;
  }
}
