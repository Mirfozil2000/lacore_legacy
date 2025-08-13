import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { CartResponse } from "@core/domain/entity";
import { UpdateCartUseCase } from "@core/use-cases/command";

export interface FreezeCart {
  regionId: number;
}

@Injectable()
export class FreezeCartModel implements Model<FreezeCart, CartResponse> {
  constructor(private updateCart: UpdateCartUseCase) {}

  public async action(
    params: FreezeCart,
    headers: RequestHeaders
  ): Promise<CartResponse> {
    return this.updateCart.execute({ ...params, ...headers, isFrozen: true });
  }

  public validate(): void {
    return;
  }
}
