import { Services } from "@lacore/transport";

import { clientApi } from "@/entities/api";

import { ItemCode } from "../items";
import { getRegion } from "../region";

class CartApi {
  constructor(private transport: typeof clientApi) {}

  getCartCountAndPoints() {
    const model = [
      {
        name: "get-cart-count-and-points",
        params: { data: { regionId: getRegion() }, service: Services.ESHOP },
      },
    ];
    return this.transport.request(model);
  }

  getCart() {
    const data = { regionId: getRegion() };
    const model = [
      { name: "get-cart", params: { data, service: Services.ESHOP } },
      { name: "get-wallet", params: { data, service: Services.ESHOP } },
    ];
    return this.transport.request(model);
  }

  addItemToCart(itemCode: ItemCode) {
    const model = [
      {
        name: "increase-item-in-cart",
        params: {
          data: { regionId: getRegion(), itemCode },
          service: Services.ESHOP,
        },
      },
    ];
    return this.transport.request(model);
  }

  addStepToCart(props: {
    stepId: number;
    stepItems: Record<string, ItemCode>;
  }) {
    const model = [
      {
        name: "add-step-to-cart",
        params: {
          data: { regionId: getRegion(), ...props },
          service: Services.ESHOP,
        },
      },
    ];
    return this.transport.request(model);
  }

  decreaseItem(itemCode: ItemCode) {
    const model = [
      {
        name: "decrease-item-in-cart",
        params: {
          data: { regionId: getRegion(), itemCode },
          service: Services.ESHOP,
        },
      },
    ];
    return this.transport.request(model);
  }

  deleteSelectedFromCart(stepAndItems: {
    stepId?: number;
    itemCodeArray?: ItemCode[];
  }) {
    const model = [
      {
        name: "delete-selected-from-cart",
        params: {
          data: { regionId: getRegion(), ...stepAndItems },
          service: Services.ESHOP,
        },
      },
    ];
    return this.transport.request(model);
  }
}

export const cartApi = new CartApi(clientApi);
