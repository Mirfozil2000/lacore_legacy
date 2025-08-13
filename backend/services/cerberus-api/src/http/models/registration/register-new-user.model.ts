import { Model, RequestHeaders } from '@lib/models/model.base';
import {
  ArgumentInvalidException,
  ArgumentNotProvidedException,
} from '@lib/exception';
import {
  ConfirmVerifyTokenUseCase,
  CreateUserUseCase,
} from '@core/use-cases/commands';
import { Injectable } from '@nestjs/common';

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

  regionId: number;
}

export interface RegisterNewUserModelResponse {
  uid: string;
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class RegisterNewUserModel
  implements Model<RegisterNewUserModelParams, RegisterNewUserModelResponse>
{
  constructor(
    private createUser: CreateUserUseCase,
    private confirmVerifyToken: ConfirmVerifyTokenUseCase,
  ) {}

  public async action(
    params: RegisterNewUserModelParams,
    headers: RequestHeaders,
  ): Promise<RegisterNewUserModelResponse> {
    const tokeVerifyResponse = await this.confirmVerifyToken.execute({
      token: params.verifyToken,
      sessionId: headers.session,
    });

    if (!tokeVerifyResponse.verify) {
      throw new ArgumentInvalidException({
        message: 'verify_token_not_valid',
      });
    }

    const { uid, accessToken, refreshToken } = await this.createUser.execute({
      name: params.name,
      surname: params.surname,
      birthday: params.birthday,
      phonenumber: params.phoneNumber,
      email: params.email,
      password: params.password,
      sponsorUid: params.sponsorUid,
      genderSlug: params.genderSlug,
      session: headers.session,
      regionId: params.regionId,
    });

    return {
      uid,
      accessToken,
      refreshToken,
    };
  }

  public validate(params: RegisterNewUserModelParams): void {
    // Количество параметров должно быть равно 9
    if (Object.keys(params).length < 9) {
      throw new ArgumentNotProvidedException({
        message: 'register_new_user_model_params_not_provided',
      });
    }

    // Все поля заполнены
    for (const key of Object.keys(params)) {
      if (params[key] === null || params[key] === undefined) {
        throw new ArgumentNotProvidedException({
          message: `${key}_not_provided`,
        });
      }
    }

    // Пароли одинаковые
    if (params.password !== params.confirmPassword) {
      throw new ArgumentNotProvidedException({
        message: 'password_not_match',
      });
    }
  }
}
