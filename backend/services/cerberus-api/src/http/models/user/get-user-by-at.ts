import { FindUserByUseCase } from '@core/use-cases/query';
import { Model, RequestHeaders } from '@lib/models/model.base';
import { Injectable } from '@nestjs/common';

export interface GetUserByAccessTokenResponse {
  uid: string;
  name: string;
  surname: string;
  phoneNumber: string;
  email: string;
  sponsorUid: string;
  gender: string;
  birthday: string;
  id: number;
}

@Injectable()
export class GetUserByAccessTokenModel
  implements Model<void, GetUserByAccessTokenResponse>
{
  constructor(private findUserByQuery: FindUserByUseCase) {}

  public async action(
    _params: void,
    headers: RequestHeaders,
  ): Promise<GetUserByAccessTokenResponse> {
    const { accessToken } = headers;

    const { user } = await this.findUserByQuery.execute({ accessToken });

    return {
      uid: user.uid,
      name: user.name,
      surname: user.surname,
      phoneNumber: user.phonenumber,
      email: user.email,
      sponsorUid: user.sponsorUid,
      gender: user.gender,
      birthday: String(user.birthday),
      id: user.id,
    };
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-empty-function
  public validate(_params: void): void {}
}
