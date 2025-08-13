import { Services } from "@lacore/transport";

import { clientApi } from "@/entities/api";

class Api {
  constructor(private transport: typeof clientApi) {}

  verifyPhoneNumber(recaptchaToken: string) {
    const model = [{
      name: 'verify-recaptcha',
      params: {
        data: { recaptchaToken },
        service: Services.CERBER,
      }
    }];

    return this.transport.request(model);
  }
}

export const antiRobotApi = new Api(clientApi);
