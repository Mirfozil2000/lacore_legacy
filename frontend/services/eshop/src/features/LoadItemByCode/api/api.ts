import { Services } from "@lacore/transport";

import { clientApi } from "@/entities/api";
import { ItemCode } from "@/entities/items";
import { getRegion } from "@/entities/region";

class LoadItemByCodeApi {
  constructor(private transport: typeof clientApi) {}

  LoadItemByCodeApi(code: ItemCode) {
    const model = [
      {
        name: "get-item-by-code",
        params: {
          data: { code, regionId: getRegion() },
          service: Services.ESHOP,
        },
      },
    ];

    return this.transport.request(model);
  }
}

export const loadItemByCodeApi = new LoadItemByCodeApi(clientApi);
