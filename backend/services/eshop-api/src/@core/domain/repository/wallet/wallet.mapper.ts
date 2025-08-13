import { Mapper } from "@lib/domain/mapper.base";
import { Injectable } from "@nestjs/common";
import { Wallets } from "@prisma/client";
import { WalletEntity, WalletEntityResponse } from "@core/domain/entity";
import {
  DBWalletHistory,
  WalletDbRecordFullType,
  WalletHistoryResponse,
} from "./wallet.mapper-types";
import { ValuesObjectCache } from "@core/cache/values-object.cache";
import { CurrencyVO, RegionVO } from "@core/domain/values-object";
import { WalletHistoryVO } from "@core/domain/values-object/wallet-history/wallet-history.vo";
import { getCurrencyIdByRegionId } from "@core/domain/entity/wallet/helpers";

type WalletystemFields = "created_at" | "updated_at" | "deleted_at";
@Injectable()
export class WalletMapper
  implements
    Mapper<
      WalletEntity,
      Omit<Wallets | WalletDbRecordFullType, WalletystemFields>,
      unknown
    >
{
  constructor(private valuesObjectCache: ValuesObjectCache) {}
  toDatabase(entity: WalletEntity) {
    const props = entity.getProps();
    return {
      id: props.id || undefined,
      user_id: props.userId,
      region_id: props.region.id,
      is_frozen: props.isFrozen,
      amount: props.amount,
    };
  }
  async toEntity(dbRecord: WalletDbRecordFullType): Promise<WalletEntity> {
    const region = new RegionVO(
      await this.valuesObjectCache.getRegion(dbRecord.region_id)
    );

    const walletHistory = dbRecord?.WalletHistory?.map(
      (walletHistory) =>
        new WalletHistoryVO({
          id: walletHistory?.id,
          currency: new CurrencyVO(walletHistory.Currency),
          fiatAmount: walletHistory?.fiat_amount,
          pointsAmount: walletHistory?.points_amount,
          fiatPointsRate: walletHistory?.fiat_points_rate,
          details: walletHistory?.details,
          walletId: walletHistory?.wallet_id,
          operationId: walletHistory?.Operation?.id,
          operationSlug: walletHistory?.Operation?.slug,
          yearMonth: walletHistory?.year_month,
          createdAt: walletHistory?.created_at,
        })
    );

    return new WalletEntity({
      props: {
        userId: dbRecord.user_id,
        region,
        isFrozen: dbRecord.is_frozen,
        amount: dbRecord.amount,
        walletHistory,
      },
      id: dbRecord?.id,
    });
  }

  async toResponse(entity: WalletEntity): Promise<WalletEntityResponse> {
    const currencyId = getCurrencyIdByRegionId(entity.getProps().region.id);
    const currency = new CurrencyVO(
      await this.valuesObjectCache.getCurrency(currencyId)
    );

    return {
      id: entity.getProps()?.id,
      userId: entity.getProps().userId,
      regionId: entity.getProps().region.id,
      isFrozen: entity.getProps().isFrozen,
      amount: entity.getProps().amount,
      walletHistory: entity.getProps()?.walletHistory,
      currencyId: currency.id,
      currencySlug: currency.slug,
    };
  }

  walletHistoryToResponse(
    walletHistory: WalletHistoryVO
  ): WalletHistoryResponse {
    return {
      id: walletHistory.id,
      amount: walletHistory.getAll.fiatAmount,
      ...walletHistory.getAll,
    };
  }

  dbWalletHistoryToVo(dbRec: DBWalletHistory) {
    return new WalletHistoryVO({
      id: dbRec?.id,
      currency: new CurrencyVO(dbRec.Currency),
      fiatAmount: dbRec?.fiat_amount,
      pointsAmount: dbRec?.points_amount,
      fiatPointsRate: dbRec?.fiat_points_rate,
      details: dbRec?.details,
      walletId: dbRec?.wallet_id,
      operationId: dbRec?.Operation?.id,
      operationSlug: dbRec?.Operation?.slug,
      yearMonth: dbRec?.year_month,
      createdAt: dbRec?.created_at,
    });
  }
}
