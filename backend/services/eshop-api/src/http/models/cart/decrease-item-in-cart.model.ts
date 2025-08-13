import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { DeleteItemFromCartUseCase } from "@core/use-cases/command";
import { FindCartByUserIdUseCase } from "@core/use-cases/query";
import { CartResponse } from "@core/domain/entity";

export interface DecreaseItemInCart {
  itemCode: string;
  regionId: number;
}

@Injectable()
export class DecreaseItemInCartModel
  implements Model<DecreaseItemInCart, CartResponse | null>
{
  constructor(
    private deleteItemsInCart: DeleteItemFromCartUseCase,
    private findCartByUserId: FindCartByUserIdUseCase
  ) {}

  public async action(
    params: DecreaseItemInCart,
    headers: RequestHeaders
  ): Promise<CartResponse | null> {
    await this.deleteItemsInCart.execute({ ...params, ...headers });

    return this.findCartByUserId.execute({ ...params, ...headers });
  }

  public validate(): void {
    return;
  }
}
