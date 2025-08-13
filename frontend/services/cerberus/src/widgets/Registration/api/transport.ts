import { Services } from "@lacore/transport";

import { clientApi } from "@/entities/api";
import { getRegion } from "@/entities/config";

export interface RegisterNewUserModelParams {
  name: string;
  surname: string;
  phoneNumber: string;
  email: string;
  // YYYY-MM-DD
  birthday: string;
  genderSlug: string;
  password: string;
  confirmPassword: string;
  sponsorUid: string;

  verifyToken: string;
}

class Api {
  constructor(private transport: typeof clientApi) {}

  registrationNewUser(user: RegisterNewUserModelParams) {
    const model = [
      {
        name: "register-new-user",
        params: {
          data: { ...user, regionId: getRegion() },
          service: Services.CERBER,
        },
      },
    ];

    return this.transport.request(model);
  }
}

export const registrationApi = new Api(clientApi);
