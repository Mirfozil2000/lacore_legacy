import { Injectable } from "@nestjs/common";
import { GetItemsByFilterQuery } from "./get-items-by-filter.query";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import { ItemMapper, ItemRepository } from "@core/domain/repository";
import { ItemEntityResponse } from "@core/domain/entity";

@Injectable()
export class GetItemsByFilterUseCase {
  constructor(
    private itemRepository: ItemRepository,
    private itemMapper: ItemMapper
  ) {}

  async execute(
    request: QueryProps<GetItemsByFilterQuery>
  ): Promise<ItemEntityResponse[]> {
    try {
      const query = new GetItemsByFilterQuery({ ...request });
      await query.validate();
      const entityItems = await this.itemRepository.getItemsByFilter({
        ...query,
      });

      return entityItems.map((el) => this.itemMapper.toResponse(el));
    } catch (err) {
      classValidatorErrorParser(err, "get_items_by_filters_use_case");
    }
  }
}
