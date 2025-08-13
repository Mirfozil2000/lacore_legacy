import { Services } from "@lacore/transport";

import { clientApi } from "@/entities/api";

class Api {
  constructor(private api: typeof clientApi) {}

  verifySponsor(sponsorId: string) {
    const models = [
      {
        name: "get-sponsor-by-id",
        params: {
          data: {
            sponsorId,
          },
          service: Services.CERBER,
        },
      },
    ];

    return this.api.request(models);
  }
}

export const verifySponsorApi = new Api(clientApi);
