import { Model, RequestHeaders } from '@lib/models/model.base';
import { ArgumentNotProvidedException } from '@lib/exception';
import { Injectable } from '@nestjs/common';
import { CreateAccessTokenUseCase } from '@core/use-cases/commands';

export interface GetTokensByFormModelParams {
  login: string;
  password: string;
}

export interface GetTokensByFormModelResponse {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class GetTokensByFormModel
  implements Model<GetTokensByFormModelParams, GetTokensByFormModelResponse>
{
  constructor(private createAccessToken: CreateAccessTokenUseCase) {}

  public async action(
    params: GetTokensByFormModelParams,
    headers: RequestHeaders,
  ): Promise<GetTokensByFormModelResponse> {
    const session = headers.session;

    const { accessToken, refreshToken } = await this.createAccessToken.execute({
      login: params.login,
      password: params.password,
      session,
    });

    return {
      accessToken,
      refreshToken,
    };
  }

  public validate(params: GetTokensByFormModelParams): void {
    if (!params.login) {
      throw new ArgumentNotProvidedException({
        message: 'login_not_provided',
      });
    }

    if (!params.password) {
      throw new ArgumentNotProvidedException({
        message: 'password_not_provided',
      });
    }
  }
}
