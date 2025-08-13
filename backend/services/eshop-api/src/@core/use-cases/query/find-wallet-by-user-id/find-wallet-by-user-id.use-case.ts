import { Injectable } from "@nestjs/common";
import { FindWalletByUserIdQuery } from "./find-wallet-by-user-id.query";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import { WalletMapper, WalletRepository } from "@core/domain/repository";
import { WalletEntity, WalletEntityResponse } from "@core/domain/entity";
import { getCurrencyIdByRegionId } from "@core/domain/entity/wallet/helpers";
import { RegionVO } from "@core/domain/values-object";

const multiply = (x: number, y: number) => Math.imul(x * 100, y * 100) / 10000;

@Injectable()
export class FindWalletByUserIdUseCase {
  constructor(
    private walletRepo: WalletRepository,
    private mapper: WalletMapper
  ) {}

  async execute(
    request: QueryProps<FindWalletByUserIdQuery>
  ): Promise<WalletEntityResponse | null> {
    try {
      const query = new FindWalletByUserIdQuery({ ...request });
      await query.validate();
      const walletWOHistory = await this.walletRepo.findWalletByUserId({
        ...query,
        getWalletHistory: false,
      });
      if (walletWOHistory === null) {
        const newWalletEntity = WalletEntity.create({
          ...query,
          region: new RegionVO({ id: query.regionId }),
          isFrozen: false,
          amount: 0,
        });
        const newWallet = await this.walletRepo.create(newWalletEntity);
        return await this.mapper.toResponse(newWallet);
      }

      const rate = await this.walletRepo.getPersonalPointsFiatRate(
        getCurrencyIdByRegionId(query.regionId)
      );
      const response = await this.mapper.toResponse(walletWOHistory);
      return {
        ...response,
        amount: Math.floor(multiply(response.amount, rate) * 100) / 100,
      };
    } catch (err) {
      classValidatorErrorParser(err, "find_wallet_by_user_id_use_case");
    }
  }
}
