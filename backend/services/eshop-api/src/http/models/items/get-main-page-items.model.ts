import { GetItemsByFilterUseCase } from "@core/use-cases/query";
import { Model } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { ItemEntityResponse } from "@core/domain/entity";

type ResponseType = {
  newItems: ItemEntityResponse[];
  recommendedItems: ItemEntityResponse[];
  proffitableItems: ItemEntityResponse[];
  carouselItems: ItemEntityResponse[];
};
@Injectable()
export class GetMainPageItemsModel implements Model<unknown, ResponseType> {
  constructor(private getItemsByFilter: GetItemsByFilterUseCase) {}

  public async action(params: { regionId: number }): Promise<ResponseType> {
    const twelveItems = await this.getItemsByFilter.execute({
      limit: 12,
      regionId: params.regionId,
    });

    const withDescription = await this.getItemsByFilter.execute({
      limit: 3,
      regionId: params.regionId,
      getFullItems: true,
    });

    return {
      newItems: twelveItems.slice(0, 4),
      recommendedItems: twelveItems.slice(4, 8),
      proffitableItems: twelveItems.slice(8, 12),
      carouselItems: withDescription,
    };
  }

  public validate(): void {
    return;
  }
}
