import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { FindCartByUserIdUseCase } from "@core/use-cases/query";

export interface GetCart {
  regionId: number;
}

@Injectable()
export class GetCartCountAndPointsModel
  implements Model<GetCart, { cartCount: number; cartPoints: number }>
{
  constructor(private findCartByUserId: FindCartByUserIdUseCase) {}

  public async action(
    params: GetCart,
    headers: RequestHeaders
  ): Promise<{ cartCount: number; cartPoints: number }> {
    const reponse = await this.findCartByUserId.execute({
      ...params,
      ...headers,
    });
    return {
      cartCount: reponse?.cartCount || 0,
      cartPoints: reponse?.cartPoints || 0,
    };
  }

  public validate(): void {
    return;
  }
}
