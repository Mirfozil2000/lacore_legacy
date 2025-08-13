import {
  GetItemsByFilterUseCase,
  GetItemsByRandomUseCase,
} from "@core/use-cases/query";
import { Model } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { ItemEntityResponse } from "@core/domain/entity";
import { ArgumentNotProvidedException } from "@lib/exception";

export interface GetSimilarItems {
  price: {
    from?: number;
    to?: number;
  };
  catalogSlug: string;
  itemCode: string;
  regionId: number
}

@Injectable()
export class GetSimilarItemsModel
  implements Model<GetSimilarItems, { items: ItemEntityResponse[] }>
{
  constructor(
    private getItemsByfilter: GetItemsByFilterUseCase,
    private getItemsByRandom: GetItemsByRandomUseCase
  ) {}

  public async action(
    params: GetSimilarItems
  ): Promise<{ items: ItemEntityResponse[] }> {
    const similarItems: ItemEntityResponse[] =
      await this.getItemsByfilter.execute({
        ...params,
        limit: 5,
        regionId: params.regionId,
      });

    if (similarItems.length < 5) {
      const randomItems = await this.getItemsByRandom.execute({
        take: 5 - similarItems.length,
        regionId: params.regionId,
      });

      return {
        items: [...similarItems, ...randomItems]
          .filter((item) => item.code !== params.itemCode)
          .slice(0, 4),
      };
    }

    return {
      items: similarItems
        .filter((item) => item.code !== params.itemCode)
        .slice(0, 4),
    };
  }

  public validate(params: GetSimilarItems): void {
    if (!params.catalogSlug) {
      throw new ArgumentNotProvidedException({
        message: "catalogSlug_props_not_provided",
      });
    }

    if (!params.price.from || !params.price.to) {
      throw new ArgumentNotProvidedException({
        message: "price_props_not_provided",
      });
    }
  }
}
