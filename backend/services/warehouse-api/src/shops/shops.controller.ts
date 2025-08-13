import { Controller, Get, Param } from '@nestjs/common';
import { ShopsService } from './shops.service';

@Controller('shops')
export class ShopsController {
  constructor(private readonly shopsService: ShopsService) {}

  @Get(':regionId')
  findByRegion(@Param('regionId') regionId: string) {
    return this.shopsService.findByRegionId(+regionId);
  }
}
