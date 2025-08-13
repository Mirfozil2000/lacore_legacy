import { Injectable } from "@nestjs/common";
import { FindOrdersByFiltersQuery } from "./find-orders-by-filters.query";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import { OrderMapper, OrderRepository } from "@core/domain/repository";
import { OrderResponse } from "@core/domain/entity";

@Injectable()
export class FindOrdersByFiltersUseCase {
  constructor(
    private orderRepository: OrderRepository,
    private mapper: OrderMapper
  ) {}

  async execute(
    request: QueryProps<FindOrdersByFiltersQuery>
  ): Promise<{ orders: OrderResponse[]; total: number }> {
    try {
      const query = new FindOrdersByFiltersQuery({ ...request });
      await query.validate();
      const orderEntities = await this.orderRepository.findAll({ ...query });

      const total = await this.orderRepository.countAll({ ...query });

      return {
        orders: await Promise.all([
          ...orderEntities.map((dbRec) => this.mapper.toResponse(dbRec)),
        ]),
        total: total,
      };
    } catch (err) {
      classValidatorErrorParser(err, "find_order_by_id_use_case");
    }
  }
}
