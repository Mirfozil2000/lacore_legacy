import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { AddItemToCartUseCase } from "@core/use-cases/command";
import { CartResponse } from "@core/domain/entity";
import { FindCartByUserIdUseCase } from "@core/use-cases/query";

export interface IncreaseItemInCart {
  itemCode: string;
  regionId: number;
}

@Injectable()
export class IncreaseItemInCartModel
  implements Model<IncreaseItemInCart, CartResponse | null>
{
  constructor(
    private addItemToCart: AddItemToCartUseCase,
    private findCartByUserId: FindCartByUserIdUseCase
  ) {}

  public async action(
    params: IncreaseItemInCart,
    headers: RequestHeaders
  ): Promise<CartResponse | null> {
    await this.addItemToCart.execute({ ...params, ...headers });
    return this.findCartByUserId.execute({ ...params, ...headers });
  }

  public validate(): void {
    return;
  }
}
