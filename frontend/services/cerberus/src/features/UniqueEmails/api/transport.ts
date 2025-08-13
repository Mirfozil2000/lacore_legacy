import { Services } from "@lacore/transport";

import { clientApi } from "@/entities/api";

class Api {
  constructor(private api: typeof clientApi) {}

  isEmailUnique(email: string) {
    const models = [{
      name: 'check-email-unique',
      params: {
        data: {
          email,
        },
        service: Services.CERBER
      }
    }];

    return this.api.request(models);
  }
}

export const uniqueEmailsApi = new Api(clientApi);
