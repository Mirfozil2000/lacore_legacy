import { Injectable } from "@nestjs/common";
import { GetStepByIdOrCodeQuery } from "./get-steps-by-id-or-code.query";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import {
  StepRepository,
  StepMapper,
  WarehouseRepository,
} from "@core/domain/repository";
import { StepEntityResponse } from "@core/domain/entity";

@Injectable()
export class GetStepByIdOrCodeUseCase {
  constructor(
    private stepRepository: StepRepository,
    private stepMapper: StepMapper,
    private warehouseItemRepo: WarehouseRepository
  ) {}

  async execute(
    request: QueryProps<GetStepByIdOrCodeQuery>
  ): Promise<StepEntityResponse> {
    try {
      const query = new GetStepByIdOrCodeQuery({ ...request });
      await query.validate();

      let stepDetails: StepEntityResponse | null = null;

      if (query?.stepId) {
        const stepEntity = await this.stepRepository.findById({
          id: query.stepId,
          regionId: query.regionId,
        });
        stepDetails = this.stepMapper.toResponse(stepEntity);
      } else if (query?.stepCode) {
        const stepEntity = await this.stepRepository.findByCode({
          code: query.stepCode,
          regionId: query.regionId,
        });
        stepDetails = this.stepMapper.toResponse(stepEntity);
      }

      const itemsByQuantity = stepDetails.items
        .map(({ items }) => items)
        .flat()
        .map(({ itemId }) => itemId)
        .reduce((acc, curr) => {
          const duplicated = acc.filter(({ itemId }) => itemId === curr)[0];
          if (!duplicated) {
            return [...acc, { itemId: curr, quantity: 1 }];
          } else {
            return acc.map((itemQuantity) =>
              itemQuantity.itemId === curr
                ? { itemId: curr, quantity: duplicated.quantity + 1 }
                : itemQuantity
            );
          }
        }, []);

      const availableWarehouseItems =
        await this.warehouseItemRepo.getWarehouseQuantityByItemIds(
          request.regionId,
          itemsByQuantity.map(({ itemId }) => itemId)
        );

      const availableQuantityMap = availableWarehouseItems.reduce(
        (acc, { item_id, quantity }) => ({
          ...acc,
          [String(item_id)]: quantity,
        }),
        {}
      );

      const availableStepItems = [];

      itemsByQuantity.forEach(({ itemId, quantity }) => {
        const value = availableQuantityMap[String(itemId)];
        if (typeof value !== "undefined" && value > 0 && value >= quantity) {
          availableStepItems.push(itemId);
        }
      });

      const items = stepDetails.items.map(({ items, itemGroupId }) => ({
        itemGroupId,
        items: items.filter(({ itemId }) =>
          availableStepItems.includes(itemId)
        ),
      }));

      return { ...stepDetails, items };
    } catch (err) {
      classValidatorErrorParser(err, "get_step_by_id_use_case");
    }
  }
}
