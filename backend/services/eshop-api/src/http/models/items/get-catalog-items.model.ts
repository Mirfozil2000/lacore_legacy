import { GetItemsByFilterUseCase } from "@core/use-cases/query";
import { ArgumentNotProvidedException } from "@lib/exception";
import { Model } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { ItemEntityResponse } from "@core/domain/entity";

export interface GetCatalogItems {
  price?: {
    from?: number;
    to?: number;
  };
  catalogSlug: string;
  limit?: number;
  offset?: number;
  regionId: number
}
type ItemData = {
  items: ItemEntityResponse[];
};
@Injectable()
export class GetCatalogItemsModel implements Model<GetCatalogItems, ItemData> {
  constructor(private getItemsByfilter: GetItemsByFilterUseCase) {}

  public async action(params: GetCatalogItems): Promise<ItemData> {
    return {
      items: await this.getItemsByfilter.execute({
        ...params,
      }),
    };
  }

  public validate(params: GetCatalogItems): void {
    if (params.limit === 0) {
      throw new ArgumentNotProvidedException({
        message: "limit_not_valid",
      });
    }

    if (!params.catalogSlug) {
      throw new ArgumentNotProvidedException({
        message: "catalogSlug_props_not_provided",
      });
    }
  }
}
