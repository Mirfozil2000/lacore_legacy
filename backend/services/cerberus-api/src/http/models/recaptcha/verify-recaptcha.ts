import { Model, RequestHeaders } from '@lib/models/model.base';
import { ArgumentNotProvidedException } from '@lib/exception';
import { Injectable } from '@nestjs/common';
import { RecaptchaApi } from '@external/recaptcha';
import { CreateVerifyTokenUseCase } from '@core/use-cases/commands';

export interface VerifyRecaptchaModelParams {
  recaptchaToken: string;
}

export interface VerifyRecaptchaModelResponse {
  token?: string;
  userValid: boolean;
}

@Injectable()
export class VerifyRecaptchaModel
  implements Model<VerifyRecaptchaModelParams, VerifyRecaptchaModelResponse>
{
  constructor(
    private recaptchaApi: RecaptchaApi,
    private createVerifyToken: CreateVerifyTokenUseCase,
  ) {}

  public async action(
    params: VerifyRecaptchaModelParams,
    headers: RequestHeaders,
  ): Promise<VerifyRecaptchaModelResponse> {
    const { session } = headers;
    const { recaptchaToken } = params;

    const isUser = await this.recaptchaApi.verifyByToken(recaptchaToken);

    if (!isUser) {
      return {
        userValid: false,
      };
    }

    const result = await this.createVerifyToken.execute({
      payload: {
        session,
      },
    });

    return {
      token: result.token,
      userValid: true,
    };
  }

  public validate(params: VerifyRecaptchaModelParams): void {
    if (!params.recaptchaToken) {
      throw new ArgumentNotProvidedException({
        message: 'recaptcha_token_not_provided',
      });
    }
  }
}
