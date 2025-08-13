import { Services } from "@lacore/transport";

import { clientApi } from "@/entities/api";
import { getRegion } from "@/entities/region";

class StepsApi {
  constructor(private transport: typeof clientApi) {}

  loadSteps() {
    const model = [
      {
        name: "get-all-steps",
        params: { data: { regionId: getRegion() }, service: Services.ESHOP },
      },
    ];

    return this.transport.request(model);
  }

  loadStepByCode() {
    const model = [
      {
        name: "get-step-by-id-or-code",
        params: {
          data: { regionId: getRegion(), stepCode: "122309" },
          service: Services.ESHOP,
        },
      },
    ];

    return this.transport.request(model);
  }

  getStepProgress(yearMonth: number) {
    const model = [
      {
        name: "get-users-step-progress",
        params: {
          data: { regionId: getRegion(), yearMonth },
          service: Services.ESHOP,
        },
      },
    ];
    return this.transport.request(model);
  }
}

export const stepsApi = new StepsApi(clientApi);
