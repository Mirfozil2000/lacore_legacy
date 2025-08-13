import { Services } from "@lacore/transport";

import { clientApi } from "@/entities/api";

class Api {
  constructor(private transport: typeof clientApi) {}

  verifyPhoneNumber(phonenumber: string) {
    const model = [{
      name: 'check-phonenumber-unique',
      params: {
        data: { phonenumber },
        service: Services.CERBER,
      }
    }];

    return this.transport.request(model);
  }
}

export const verifyPhoneApi = new Api(clientApi);
