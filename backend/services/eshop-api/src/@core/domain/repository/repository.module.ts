import {
  ItemMapper,
  ItemRepository,
  WarehouseRepository,
  StepRepository,
  StepMapper,
  CartRepository,
  CartMapper,
  OrderMapper,
  OrderRepository,
  WalletRepository,
  WalletMapper,
  UsersPersonalPointsRepository,
  StepProgressRepository,
  StepProgressMapper,
  UserRepository,
  UserMapper,
} from "./";

import { Module } from "@nestjs/common";
import { DB } from "@core/db/prisma.service";
import { CacheService } from "@core/cache/cache.service";
import { ValuesObjectCache } from "@core/cache/values-object.cache";
import { YearMonth } from "@core/use-cases/helpers";
import { UsersPersonalPointsMapper } from "./users-personal-points/users-personal-points.mapper";
import { ManageFiatAndPoints } from "./wallet/helpers";

export const domainRepositories = [
  ItemRepository,
  WarehouseRepository,
  StepRepository,
  CartRepository,
  OrderRepository,
  WalletRepository,
  UsersPersonalPointsRepository,
  StepProgressRepository,
  UserRepository,
];
export const domainMappers = [
  ItemMapper,
  StepMapper,
  CartMapper,
  OrderMapper,
  WalletMapper,
  UsersPersonalPointsMapper,
  StepProgressMapper,
  UserMapper,
];

@Module({
  imports: [],
  providers: [
    DB,
    YearMonth,
    ManageFiatAndPoints,
    ...domainMappers,
    ...domainRepositories,
    CacheService,
    ValuesObjectCache,
  ],
  exports: [
    ...domainMappers,
    ...domainRepositories,
    ManageFiatAndPoints,
    CacheService,
    ValuesObjectCache,
  ],
})
export class RepositoryModule {}
