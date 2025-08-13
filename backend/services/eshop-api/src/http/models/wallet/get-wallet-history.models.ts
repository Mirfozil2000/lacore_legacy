import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";

import { FindWalletHistoryByUserIdUseCase } from "@core/use-cases/query";
import { WalletHistoryResponse } from "@core/domain/repository";

export interface GetWalletHistory {
  userId: number;
  regionId: number;
  offset?: number;
  limit?: number;
  fromDate?: number;
  toDate?: number;
}
@Injectable()
export class GetWalletHistoryModel
  implements
    Model<
      GetWalletHistory,
      {
        walletBalance: number;
        walletHistory: WalletHistoryResponse[];
        total: number;
      }
    >
{
  constructor(private getWalletHistory: FindWalletHistoryByUserIdUseCase) {}
  public async action(
    params: GetWalletHistory,
    headers: RequestHeaders
  ): Promise<{
    walletBalance: number;
    walletHistory: WalletHistoryResponse[];
    total: number;
  }> {
    const walletHistoryAndTotal = await this.getWalletHistory.execute({
      ...params,
      ...headers,
    });
    return walletHistoryAndTotal;
  }

  public validate(): void {
    return;
  }
}
