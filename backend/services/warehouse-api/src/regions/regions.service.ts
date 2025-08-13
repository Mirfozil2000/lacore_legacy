import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class RegionsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const result = await this.prisma.regions.findMany();

    return result.map((region) => ({
      id: region.id,
      reg_name: region.name,
    }));
  }
}
