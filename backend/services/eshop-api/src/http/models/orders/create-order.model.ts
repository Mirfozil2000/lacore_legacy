import { Model, RequestHeaders } from "@lib/models/model.base";
import { Injectable } from "@nestjs/common";
import { CreateOrderUseCase } from "@core/use-cases/command";
import { OrderResponse } from "@core/domain/entity";
export interface CreateOrder {
  userId: number;
  regionId: number;
  decreaseAmountInCurrencyInWallet?: number;
  deliveryTypeSlug: string;
  deliveryPrice: number;
  deliveryAdress: string;
  sdekTariff?: number;
  recepientSurname: string;
  recepientMiddlename: string;
  recepientName: string;
  recepientPhonenumber: string;
}
@Injectable()
export class CreateOrderModel implements Model<CreateOrder, OrderResponse> {
  constructor(private createOrder: CreateOrderUseCase) {}
  public async action(
    params: CreateOrder,
    headers: RequestHeaders
  ): Promise<OrderResponse> {
    return this.createOrder.execute({ ...params, ...headers });
  }
  public validate(): void {
    return;
  }
}
