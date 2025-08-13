import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import {
  DeleteItemsFromCartUseCase,
  DeleteStepFromCartUseCase,
} from "@core/use-cases/command";
import { CartResponse } from "@core/domain/entity";
import { FindCartByUserIdUseCase } from "@core/use-cases/query";

export interface DeleteSelectedFromCart {
  regionId: number;
  stepCode?: string;
  itemCodeArray?: string[];
}

@Injectable()
export class DeleteSelectedFromCartModel
  implements Model<DeleteSelectedFromCart, CartResponse | null>
{
  constructor(
    private deleteItemsFromCart: DeleteItemsFromCartUseCase,
    private deleteStepFromCart: DeleteStepFromCartUseCase,
    private findCartByUserId: FindCartByUserIdUseCase
  ) {}

  public async action(
    params: DeleteSelectedFromCart,
    headers: RequestHeaders
  ): Promise<CartResponse | null> {
    if (params?.itemCodeArray?.length) {
      await this.deleteItemsFromCart.execute({
        userId: headers.userId,
        regionId: params.regionId,
        itemCodeArray: params.itemCodeArray,
      });
    }

    if (params?.stepCode) {
      await this.deleteStepFromCart.execute({
        userId: headers.userId,
        regionId: params.regionId,
        stepCode: params.stepCode,
      });
    }

    return this.findCartByUserId.execute({ ...params, ...headers });
  }

  public validate(): void {
    return;
  }
}
