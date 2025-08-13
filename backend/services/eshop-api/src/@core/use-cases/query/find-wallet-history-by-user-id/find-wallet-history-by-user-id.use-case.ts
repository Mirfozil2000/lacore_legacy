import { Injectable } from "@nestjs/common";
import { FindWalletHistoryByUserIdQuery } from "./find-wallet-history-by-user-id.query";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import {
  WalletHistoryResponse,
  WalletMapper,
  WalletRepository,
} from "@core/domain/repository";
import { RegionVO } from "@core/domain/values-object";
import { WalletEntity } from "@core/domain/entity";

const multiply = (x: number, y: number) => Math.imul(x * 100, y * 100) / 10000;

@Injectable()
export class FindWalletHistoryByUserIdUseCase {
  constructor(
    private walletRepo: WalletRepository,
    private mapper: WalletMapper
  ) {}

  async execute(request: QueryProps<FindWalletHistoryByUserIdQuery>): Promise<{
    walletBalance: number;
    walletCurrencyId: number;
    walletCurrencySlug: string;
    walletHistory: WalletHistoryResponse[];
    total: number;
  }> {
    try {
      const query = new FindWalletHistoryByUserIdQuery({ ...request });
      await query.validate();

      const wallet = await this.walletRepo.findWalletByUserId({
        ...query,
        getWalletHistory: true,
        ascOrDes: "desc",
      });

      if (wallet === null) {
        const newWalletEntity = WalletEntity.create({
          ...query,
          region: new RegionVO({ id: query.regionId }),
          isFrozen: false,
          amount: 0,
        });
        const newWallet = await this.walletRepo.create(newWalletEntity);
        const response = await this.mapper.toResponse(newWallet);

        return {
          walletBalance: 0,
          walletCurrencyId: response.currencyId,
          walletCurrencySlug: response.currencySlug,
          walletHistory: [],
          total: 0,
        };
      }

      const walletHistory = wallet.getProps().walletHistory;

      const walletWoFiltersTotal =
        await this.walletRepo.countWalletHistoryByUserIdAndFilters({
          ...query,
        });
      const response = await this.mapper.toResponse(wallet);
      const rate = await this.walletRepo.getPersonalPointsFiatRate(
        response.currencyId
      );
      return {
        walletBalance: Math.floor(multiply(response.amount, rate) * 100) / 100,
        walletCurrencyId: response.currencyId,
        walletCurrencySlug: response.currencySlug,
        walletHistory: walletHistory.map((wallHistory) =>
          this.mapper.walletHistoryToResponse(wallHistory)
        ),
        total: walletWoFiltersTotal,
      };
    } catch (err) {
      classValidatorErrorParser(err, "find_wallet_history_by_user_id_use_case");
    }
  }
}
