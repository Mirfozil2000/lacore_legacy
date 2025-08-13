import { Injectable } from "@nestjs/common";
import { FindOrderByIdQuery } from "./find-order-by-id.query";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import { OrderMapper, OrderRepository } from "@core/domain/repository";
import { OrderResponse } from "@core/domain/entity";

@Injectable()
export class FindOrderByIdUseCase {
  constructor(
    private orderRepository: OrderRepository,
    private mapper: OrderMapper
  ) {}

  async execute(
    request: QueryProps<FindOrderByIdQuery>
  ): Promise<OrderResponse> {
    try {
      const query = new FindOrderByIdQuery({ ...request });
      await query.validate();

      const detailedOrder = await this.orderRepository.findById({
        ...query,
        isFullOrder: true,
      });

      return this.mapper.toResponse(detailedOrder);
    } catch (err) {
      classValidatorErrorParser(err, "find_order_by_id_use_case");
    }
  }
}
