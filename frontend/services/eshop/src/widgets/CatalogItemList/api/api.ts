import { Services } from "@lacore/transport";

import { clientApi } from "@/entities/api";
import { getRegion } from "@/entities/region";

class CatalogApi {
  constructor(private transport: typeof clientApi) {}

  getCatalogPageItems(params: {
    filters: {
      price?: {
        from?: string;
        to?: string;
      };
    };
    catalogSlug: string;
  }) {
    const model = [
      {
        name: "get-catalog-items",
        params: {
          data: {
            catalogSlug: params.catalogSlug,
            price: {
              from: params.filters?.price?.from
                ? +params.filters.price.from
                : undefined,
              to: params.filters?.price?.to
                ? +params.filters.price.to
                : undefined,
            },
            regionId: getRegion(),
          },
          service: Services.ESHOP,
        },
      },
    ];
    return this.transport.request(model);
  }
}

export const catalogApi = new CatalogApi(clientApi);
