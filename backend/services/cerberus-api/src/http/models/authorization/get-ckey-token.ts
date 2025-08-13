import { Model, RequestHeaders } from '@lib/models/model.base';
import { Injectable } from '@nestjs/common';
import { CreateVerifyTokenUseCase } from '@core/use-cases/commands';

export interface GetCkeyTokenModelResponse {
  ckey: string;
}

@Injectable()
export class GetCkeyTokenModel
  implements Model<never, GetCkeyTokenModelResponse>
{
  constructor(private createVerifyToken: CreateVerifyTokenUseCase) {}

  public async action(
    _: never,
    headers: RequestHeaders,
  ): Promise<GetCkeyTokenModelResponse> {
    const session = headers.session;

    const result = await this.createVerifyToken.execute({
      payload: {
        userId: headers.userId,
        session,
      },
    });

    return {
      ckey: result.token,
    };
  }

  public validate(): void {
    // void
  }
}
