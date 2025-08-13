import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ShopsService {
  constructor(private prisma: PrismaService) {}

  async findByRegionId(regionId: number) {
    const warehouses = await this.prisma.warehouses.findMany({
      where: { regions_id: regionId },
    });

    return warehouses
      .map((warehouse) => ({
        id: warehouse.id,
        id_region: warehouse.regions_id,
        shop_name: warehouse.name,
      }))
      .filter((warehouse) => warehouse.id !== 3);
  }
}
