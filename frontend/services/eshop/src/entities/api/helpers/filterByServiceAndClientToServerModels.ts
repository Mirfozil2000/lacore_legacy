import { ClientModel, Services } from "@lacore/transport";

export const filterByServiceAndClientToServerModels = (
    models: ClientModel[],
    service: Services
) =>
    models
        .filter(({ params }) => params?.service === service)
        .map((el) => ({
            name: el.name,
            params: el.params?.data,
        }));
