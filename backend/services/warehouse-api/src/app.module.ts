import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './prisma/prisma.service';
import { RegionsService } from './regions/regions.service';
import { RegionsController } from './regions/regions.controller';
import { PrismaModule } from './prisma/prisma.module';
import { RegionsModule } from './regions/regions.module';
import { ShopsModule } from './shops/shops.module';
import { ClientsModule } from './clients/clients.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    AuthModule,
    RegionsModule,
    PrismaModule,
    ShopsModule,
    ClientsModule,
  ],
  controllers: [RegionsController],
  providers: [PrismaService, RegionsService],
})
export class AppModule {}
