import { ClientTransport, ClientModel } from "@lacore/transport";

import { clientTransport as clientTransportConfig } from "../config/transport/client";

class ClientApi {
  constructor(private transport: ClientTransport) {}

  async request(models: ClientModel[]) {
    return this.transport.request(models);
  }
}

export const clientApi = new ClientApi(
  new ClientTransport(clientTransportConfig)
);
