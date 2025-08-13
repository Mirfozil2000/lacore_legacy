import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { AddStepToCartUseCase } from "@core/use-cases/command";
import { FindCartByUserIdUseCase } from "@core/use-cases/query";
import { CartResponse } from "@core/domain/entity";

export interface AddStepToCart {
  stepId?: number;
  stepCode?: string;
  regionId: number;
  stepItems: Record<string, string>;
}

@Injectable()
export class AddStepToCartModel
  implements Model<AddStepToCart, CartResponse | null>
{
  constructor(
    private addStepToCart: AddStepToCartUseCase,
    private findCartByUserId: FindCartByUserIdUseCase
  ) {}

  public async action(
    params: AddStepToCart,
    headers: RequestHeaders
  ): Promise<CartResponse | null> {
    await this.addStepToCart.execute({
      ...params,
      ...headers,
    });
    return this.findCartByUserId.execute({ ...params, ...headers });
  }

  public validate(): void {
    return;
  }
}
