import { Model } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { ChangeOrderStatusUseCase } from "@core/use-cases/command";
import { IN_PROCESS_AT_WAREHOUSE_ORDER_STATUS_ID } from "@lib/constants";

interface ChangeOrderStatus {
  userId: number;
  regionId: number;
  orderId: number;
}

@Injectable()
export class ChangeOrderStatusToInWarehouseModel
  implements Model<ChangeOrderStatus, void>
{
  constructor(private changeStatus: ChangeOrderStatusUseCase) {}
  public async action(params: ChangeOrderStatus): Promise<void> {
    await this.changeStatus.execute({
      ...params,
      statusId: IN_PROCESS_AT_WAREHOUSE_ORDER_STATUS_ID,
    });
  }
  public validate(): void {
    return;
  }
}
