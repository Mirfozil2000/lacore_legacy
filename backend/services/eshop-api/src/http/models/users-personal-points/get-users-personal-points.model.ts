import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";

import { UsresPersonalPointsResponse } from "@core/domain/entity";
import { GetUsersPersonalPointsByDateUseCase } from "@core/use-cases/query/";

interface GetUsersPersonalPoints {
  userId: number;
  regionId: number;
  yearMonth: number;
}
@Injectable()
export class GetUsersPersonalPointsModel
  implements Model<GetUsersPersonalPoints, UsresPersonalPointsResponse>
{
  constructor(private getUsersPP: GetUsersPersonalPointsByDateUseCase) {}
  public async action(
    params: GetUsersPersonalPoints,
    headers: RequestHeaders
  ): Promise<UsresPersonalPointsResponse> {
    const usersPP = await this.getUsersPP.execute({ ...params, ...headers });
    return usersPP;
  }
  public validate(): void {
    return;
  }
}
