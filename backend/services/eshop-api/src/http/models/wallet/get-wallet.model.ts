import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";

import { FindWalletByUserIdUseCase } from "@core/use-cases/query";
import { WalletEntityResponse } from "@core/domain/entity";

export interface GetWallet {
  userId: number;
  regionId: number;
}
@Injectable()
export class GetWalletModel
  implements Model<GetWallet, { wallet: WalletEntityResponse }>
{
  constructor(private getWallet: FindWalletByUserIdUseCase) {}
  public async action(
    params: GetWallet,
    headers: RequestHeaders
  ): Promise<{ wallet: WalletEntityResponse }> {
    const wallet = await this.getWallet.execute({ ...params, ...headers });
    return { wallet };
  }
  public validate(): void {
    return;
  }
}
