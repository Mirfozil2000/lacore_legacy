import { Model, Transport } from "@lacore/transport";

import {
  cerberServerTransportConfig,
  eshopServerTransportConfig,
} from "@/entities/config/transport/server";

export class CerberApi {
  constructor(private transport: Transport) {}
  async request(models: Model[], params?: { useServerOnly: boolean }) {
    return this.transport.request(models, params);
  }
}

export const cerberApi = new CerberApi(
  new Transport(cerberServerTransportConfig)
);

export class EshopApi {
  constructor(private transport: Transport) {}
  async request(models: Model[]) {
    return this.transport.request(models);
  }
}

export const eshopApi = new EshopApi(new Transport(eshopServerTransportConfig));
