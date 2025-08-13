import { Controller, Get, Query } from '@nestjs/common';
import { ClientsService } from './clients.service';

type findClientsParams = {
  clientId?: string;
  shopId?: string;
  date?: string;
};

@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Get()
  findClients(@Query() params: findClientsParams) {
    if (!params.clientId && params.shopId) {
      return this.clientsService.findClientsByShopId(
        +params.shopId,
        params.date,
      );
    }

    if (params.clientId) {
      return this.clientsService.findClientsByClientId(
        +params.clientId,
        params.date,
      );
    }

    return {
      error: 'Invalid parameters',
    };
  }
}
