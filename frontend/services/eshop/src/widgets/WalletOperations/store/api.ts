import { Services } from "@lacore/transport";

import { clientApi } from "@/entities/api";
import { getRegion } from "@/entities/region";

class WalletApi {
  constructor(private transport: typeof clientApi) {}

  getWalletHistory(filters?: {
    offset?: number;
    limit?: number;
    fromDate?: number;
    toDate?: number;
  }) {
    const model = [
      {
        name: "get-wallet-history",
        params: {
          data: { regionId: getRegion(), ...filters },
          service: Services.ESHOP,
        },
      },
    ];
    return this.transport.request(model);
  }
}

export const walletApi = new WalletApi(clientApi);
