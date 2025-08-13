import { Injectable } from '@nestjs/common';
import { Model } from '@lib/models/model.base';
import {
  ArgumentNotProvidedException,
  ArgumentInvalidException,
} from '@lib/exception';
import { FindUserByUseCase } from '@core/use-cases/query';

export interface CheckPhonenumberUniqueModelParams {
  phonenumber: string;
}

export interface CheckPhonenumberUniqueModelResponse {
  unique: boolean;
}

@Injectable()
export class CheckPhonenumberUniqueModel
  implements
    Model<
      CheckPhonenumberUniqueModelParams,
      CheckPhonenumberUniqueModelResponse
    >
{
  constructor(private findUserByQuery: FindUserByUseCase) {}

  public async action(
    params: CheckPhonenumberUniqueModelParams,
  ): Promise<CheckPhonenumberUniqueModelResponse> {
    const res = await this.findUserByQuery.execute({
      phonenumber: params.phonenumber,
    });

    return {
      unique: res.user === null,
    };
  }

  public validate(params: CheckPhonenumberUniqueModelParams): void {
    if (!params.phonenumber) {
      throw new ArgumentNotProvidedException({
        message: 'phonenumber_not_provided',
      });
    }

    const paramToNumber = Number(params.phonenumber);

    if (Number.isNaN(paramToNumber)) {
      throw new ArgumentInvalidException({
        message: 'phonenumber_not_number',
      });
    }
  }
}
