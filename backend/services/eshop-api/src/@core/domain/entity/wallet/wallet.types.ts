import { RegionVO } from "@core/domain/values-object";
import { WalletHistoryVO } from "@core/domain/values-object/wallet-history/wallet-history.vo";

export interface WalletEntityProps {
  id?: number;
  userId: number;
  region: RegionVO;
  isFrozen: boolean;
  amount: number;
  walletHistory?: WalletHistoryVO[];
}

export interface WalletEntityResponse {
  id?: number;
  userId: number;
  regionId: number;
  isFrozen: boolean;
  amount: number;
  currencyId: number;
  currencySlug: string;
  walletHistory?: WalletHistoryVO[];
}
