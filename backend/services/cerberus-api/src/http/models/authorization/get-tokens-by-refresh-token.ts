import { Model, RequestHeaders } from '@lib/models/model.base';
import { ArgumentNotProvidedException } from '@lib/exception';
import { Injectable } from '@nestjs/common';
import { CreateAccessTokenUseCase } from '@core/use-cases/commands';

export interface GetTokensByRefreshTokenModelResponse {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class GetTokensByRefreshTokenModel
  implements Model<void, GetTokensByRefreshTokenModelResponse>
{
  constructor(private createAccessToken: CreateAccessTokenUseCase) {}

  public async action(
    _params: void,
    headers: RequestHeaders,
  ): Promise<GetTokensByRefreshTokenModelResponse> {
    if (!headers.refreshToken) {
      throw new ArgumentNotProvidedException({
        message: 'refresh_token_not_provided',
      });
    }

    const { accessToken, refreshToken } = await this.createAccessToken.execute({
      refreshToken: headers.refreshToken,
      session: headers.session,
    });

    return {
      accessToken,
      refreshToken,
    };
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-empty-function
  public validate(_params: void): void {}
}
