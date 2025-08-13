import { Model } from '@lib/models/model.base';
import { ArgumentNotProvidedException } from '@lib/exception';
import { FindUserByUseCase } from '@core/use-cases/query';
import { Injectable } from '@nestjs/common';

export interface CheckEmailUniqueModelParams {
  email: string;
}

export interface CheckEmailUniqueModelResponse {
  unique: boolean;
}

@Injectable()
export class CheckEmailUniqueModel
  implements Model<CheckEmailUniqueModelParams, CheckEmailUniqueModelResponse>
{
  constructor(private findUserByQuery: FindUserByUseCase) {}

  public async action(
    params: CheckEmailUniqueModelParams,
  ): Promise<CheckEmailUniqueModelResponse> {
    const response = await this.findUserByQuery.execute({
      email: params.email,
    });

    return {
      unique: response.user === null,
    };
  }

  public validate(params: CheckEmailUniqueModelParams): void {
    if (!params.email) {
      throw new ArgumentNotProvidedException({
        message: 'email_not_provided',
      });
    }
  }
}
