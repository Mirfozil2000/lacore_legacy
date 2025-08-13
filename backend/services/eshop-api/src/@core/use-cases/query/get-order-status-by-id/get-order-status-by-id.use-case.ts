import { Injectable } from "@nestjs/common";
import { GetOrderStatusByOrderIdQuery } from "./get-order-status-by-id.query";
import { classValidatorErrorParser } from "@core/helpers";
import { QueryProps } from "@lib/domain/query.base";
import { OrderRepository } from "@core/domain/repository";

@Injectable()
export class GetOrderStatusByOrderIdUseCase {
  constructor(private orderRepository: OrderRepository) {}

  async execute(
    request: QueryProps<GetOrderStatusByOrderIdQuery>
  ): Promise<{ statusId: number; statusSlug: string }> {
    try {
      const query = new GetOrderStatusByOrderIdQuery({ ...request });
      await query.validate();

      return this.orderRepository.getCurrentOrderStatusByOrderId({
        ...query,
      });
    } catch (err) {
      classValidatorErrorParser(err, "get_order_status_by_id_use_case");
    }
  }
}
