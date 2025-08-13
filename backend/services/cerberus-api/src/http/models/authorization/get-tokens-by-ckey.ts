import { Model, RequestHeaders } from '@lib/models/model.base';
import { ArgumentNotProvidedException } from '@lib/exception';
import { Injectable } from '@nestjs/common';
import { CreateAccessTokenUseCase } from '@core/use-cases/commands';

export interface GetTokensByCkeyModelParams {
  ckey: string;
}

export interface GetTokensByCkeyModelResponse {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class GetTokensByCkeyModel
  implements Model<GetTokensByCkeyModelParams, GetTokensByCkeyModelResponse>
{
  constructor(private createAccessToken: CreateAccessTokenUseCase) {}

  public async action(
    params: GetTokensByCkeyModelParams,
    headers: RequestHeaders,
  ): Promise<GetTokensByCkeyModelResponse> {
    const session = headers.session;

    const { accessToken, refreshToken } = await this.createAccessToken.execute({
      ckey: params.ckey,
      session,
    });

    return {
      accessToken,
      refreshToken,
    };
  }

  public validate(params: GetTokensByCkeyModelParams): void {
    if (!params.ckey) {
      throw new ArgumentNotProvidedException({
        message: 'ckey_not_provided',
      });
    }
  }
}
