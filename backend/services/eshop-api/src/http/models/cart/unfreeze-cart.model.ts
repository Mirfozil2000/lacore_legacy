import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { CartResponse } from "@core/domain/entity";
import { UpdateCartUseCase } from "@core/use-cases/command";

export interface UnFreezeCart {
  regionId: number;
}

@Injectable()
export class UnFreezeCartModel implements Model<UnFreezeCart, CartResponse> {
  constructor(private updateCart: UpdateCartUseCase) {}

  public async action(
    params: UnFreezeCart,
    headers: RequestHeaders
  ): Promise<CartResponse> {
    return this.updateCart.execute({ ...params, ...headers, isFrozen: false });
  }

  public validate(): void {
    return;
  }
}
