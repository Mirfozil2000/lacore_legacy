import {
  ClientModel,
  Services,
  Response as clientTransportResponse,
} from "@lacore/transport";

import { filterByServiceAndClientToServerModels } from "@/entities/api/helpers/filterByServiceAndClientToServerModels";
import { cerberApi, eshopApi } from "@server/transport";

/**
 * Proxy for models
 * @param req
 * @returns
 */
export async function POST(req: Request) {
  try {
    const { models: request }: { models: ClientModel[] } = await req.json();
    const map: string[] = request?.map(({ name }) => name);
    const cerberReq = filterByServiceAndClientToServerModels(
      request,
      Services.CERBER
    );
    const eShopReq = filterByServiceAndClientToServerModels(
      request,
      Services.ESHOP
    );

    let response: clientTransportResponse[] = Array(request.length);

    if (cerberReq.length) {
      const cerberResponse = await cerberApi.request(cerberReq);

      if (cerberResponse.length !== cerberReq.length) {
        //(хотим 3 модели, а вернуло 2/4 и тд)
        response = Array(request.length).fill({
          state: "error",
          error: {
            code: "LOGIC.MODELS_COUNT_BACK_FRONTBACK", // модельки не сходятся
            message: "model_count_unexpectable",
            details: {
              requestCount: cerberReq.length,
              responseCount: cerberResponse.length,
              service: Services.CERBER,
            },
          },
        });
      } else {
        cerberReq.map((elem, id) => {
          const res = cerberResponse[id];
          const resId = map.findIndex((val) => val === elem.name);

          if (!response[resId] && resId >= 0) response[resId] = res;
        });
      }
    }
    if (eShopReq.length) {
      const eShopResponse = await eshopApi.request(eShopReq);

      if (eShopResponse.length !== eShopReq.length) {
        //(хотим 3 модели, а вернуло 2/4 и тд)
        response = Array(request.length).fill({
          state: "error",
          error: {
            code: "LOGIC.MODELS_COUNT_BACK_FRONTBACK", // модельки не сходятся
            message: "model_count_unexpectable",
            details: {
              requestCount: eShopReq.length,
              responseCount: eShopResponse.length,
              service: Services.CERBER,
            },
          },
        });
      } else {
        eShopReq.map((elem, id) => {
          const res = eShopResponse[id];
          const resId = map.findIndex((val) => val === elem.name);
          response[resId] = res;
        });
      }
    }

    return Response.json(response);
  } catch (error) {
    console.log('Error on api/models/route.ts: ', error);
  }
}
