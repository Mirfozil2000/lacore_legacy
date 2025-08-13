import { Injectable } from "@nestjs/common";
import { GetItemsByRandomQuery } from "./get-items-by-random.query";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import { ItemMapper, ItemRepository } from "@core/domain/repository";
import { ItemEntityResponse } from "@core/domain/entity";

@Injectable()
export class GetItemsByRandomUseCase {
  constructor(
    private itemRepository: ItemRepository,
    private itemMapper: ItemMapper
  ) {}

  async execute(
    request: QueryProps<GetItemsByRandomQuery>
  ): Promise<ItemEntityResponse[]> {
    try {
      const query = new GetItemsByRandomQuery({ ...request });
      await query.validate();
      const entityItems = await this.itemRepository.findRandomItems({
        ...query,
      });

      return entityItems.map((el) => this.itemMapper.toResponse(el));
    } catch (err) {
      classValidatorErrorParser(err, "get_items_by_random_use_case");
    }
  }
}
