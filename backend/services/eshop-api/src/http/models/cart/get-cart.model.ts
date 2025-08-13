import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { CartResponse } from "@core/domain/entity";
import { FindCartByUserIdUseCase } from "@core/use-cases/query";

export interface GetCart {
  regionId: number;
  userId?: number;
}

@Injectable()
export class GetCartModel implements Model<GetCart, CartResponse | null> {
  constructor(private findCartByUserId: FindCartByUserIdUseCase) {}

  public async action(
    params: GetCart,
    headers: RequestHeaders
  ): Promise<CartResponse | null> {
    return this.findCartByUserId.execute({ ...params, ...headers });
  }

  public validate(): void {
    return;
  }
}
