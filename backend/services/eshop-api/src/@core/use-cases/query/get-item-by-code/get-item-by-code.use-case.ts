import { Injectable } from "@nestjs/common";
import { GetItemByCodeByQueryByQuery } from "./get-item-by-code.query";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import { ItemRepository, ItemMapper } from "@core/domain/repository";
import { ItemEntityResponse } from "@core/domain/entity";

@Injectable()
export class GetItemByCodeByQueryUseCase {
  constructor(
    private itemRepository: ItemRepository,
    private itemMapper: ItemMapper
  ) {}

  async execute(
    request: QueryProps<GetItemByCodeByQueryByQuery>
  ): Promise<ItemEntityResponse> {
    try {
      const query = new GetItemByCodeByQueryByQuery({ ...request });
      await query.validate();

      const entityItem = await this.itemRepository.findByCode({
        code: query.code,
        regionId: query.regionId,
      });

      return this.itemMapper.toResponse(entityItem);
    } catch (err) {
      classValidatorErrorParser(err, "get_item_by_code_props_not_provided");
    }
  }
}
