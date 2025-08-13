import { Services } from "@lacore/transport";

import { clientApi } from "@/entities/api";
import { getRegion } from "@/entities/region";

class MainPageApi {
  constructor(private transport: typeof clientApi) {}

  getMainPageItems() {
    const model = [
      {
        name: "get-main-page-items",
        params: { data: { regionId: getRegion() }, service: Services.ESHOP },
      },
    ];

    return this.transport.request(model);
  }
}

export const mainPageApi = new MainPageApi(clientApi);
