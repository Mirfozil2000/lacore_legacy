import { Model } from '@lib/models/model.base';
import { ArgumentNotProvidedException } from '@lib/exception';
import { FindUserByUseCase } from '@core/use-cases/query';
import { Injectable } from '@nestjs/common';

export interface GetSponsorByIdModelParams {
  sponsorId: number;
}

export interface GetSponsorByIdModelParamsResponse {
  exist: boolean;
  full_name?: string;
}

@Injectable()
export class GetSponsorByIdModel
  implements
    Model<GetSponsorByIdModelParams, GetSponsorByIdModelParamsResponse>
{
  constructor(private findUserByQuery: FindUserByUseCase) {}

  private maskFullname(name: string, surname: string): string {
    if (!name) {
      name = ' ';
    }

    return `${surname} ${name[0].toUpperCase()}.`;
  }

  public async action(
    params: GetSponsorByIdModelParams,
  ): Promise<GetSponsorByIdModelParamsResponse> {
    const res = await this.findUserByQuery.execute({
      userId: parseInt(String(params.sponsorId), 10),
    });

    let fullName: string | undefined;

    if (res && res.user) {
      fullName = this.maskFullname(res.user.name, res.user.surname);
    }

    return {
      exist: res.user !== null,
      full_name: fullName,
    };
  }

  public validate(params: GetSponsorByIdModelParams): void {
    if (!params.sponsorId) {
      throw new ArgumentNotProvidedException({
        message: 'id_not_provided',
      });
    }
  }
}
