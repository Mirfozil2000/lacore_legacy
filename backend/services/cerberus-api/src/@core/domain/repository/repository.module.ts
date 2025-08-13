import {
  UserRepository,
  TokenVerifyRepository,
  CredentialRepository,
  TokenVerifyMapper,
  UserMapper,
  CredentialMapper,
} from '.';

import { Module } from '@nestjs/common';
import { DB } from '@core/db/prisma.service';
import { CacheService } from '@core/cache/cache.service';
import { ValuesObjectCache } from '@core/cache/values-object.cache';
import { YearMonth } from '@core/helpers/year-month';

export const domainRepositories = [
  TokenVerifyRepository,
  UserRepository,
  CredentialRepository,
  YearMonth,
];
export const domainMappers = [TokenVerifyMapper, UserMapper, CredentialMapper];

@Module({
  imports: [],
  providers: [
    DB,
    ...domainMappers,
    ...domainRepositories,
    CacheService,
    ValuesObjectCache,
  ],
  exports: [
    ...domainMappers,
    ...domainRepositories,
    CacheService,
    ValuesObjectCache,
  ],
})
export class RepositoryModule {}
