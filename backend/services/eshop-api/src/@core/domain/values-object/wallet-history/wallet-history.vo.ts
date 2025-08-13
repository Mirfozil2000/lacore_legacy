import { ValuesObject } from "@lib/domain/vo.base";
import { CurrencyVO } from "../currency/currency.vo";

export interface WalletHistoryVOProps {
  id: number;
  walletId: number;
  operationId: number;
  operationSlug: string;
  pointsAmount: number;
  fiatAmount: number;
  fiatPointsRate: number;
  currency: CurrencyVO;
  details: string;
  createdAt?: Date;
  yearMonth: number;
}

export class WalletHistoryVO extends ValuesObject<WalletHistoryVOProps> {
  public get getAll() {
    return {
      id: this.props.id,
      walletId: this.props.walletId,
      operationSlug: this.props.operationSlug,
      operationId: this.props.operationId,
      yearMonth: this.props.yearMonth,
      pointsAmount: this.props.pointsAmount,
      fiatAmount: this.props.fiatAmount,
      fiatPointsRate: this.props.fiatPointsRate,
      currencyId: this.props.currency.id,
      currencySlug: this.props.currency.slug,
      details: this.props.details,
      createdAt: this.props.createdAt,
    };
  }
}
