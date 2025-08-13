import { GetItemByCodeByQueryUseCase } from "@core/use-cases/query";
import { ArgumentNotProvidedException } from "@lib/exception";
import { Model } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { ItemEntityResponse } from "@core/domain/entity";

export interface GetItemByCodeByQuery {
  code: string;
  regionId: number;
}

@Injectable()
export class GetItemByCodeByQueryModel
  implements Model<GetItemByCodeByQuery, ItemEntityResponse>
{
  constructor(private getItemByCode: GetItemByCodeByQueryUseCase) {}

  public async action(
    params: GetItemByCodeByQuery
  ): Promise<ItemEntityResponse> {
    return this.getItemByCode.execute({ ...params });
  }

  public validate(params: GetItemByCodeByQuery): void {
    if (!params.code) {
      throw new ArgumentNotProvidedException({
        message: "code_not_provided",
      });
    }
  }
}
