import { CacheService } from './cache.service';
import { Gender, Region, Role } from '@prisma/client';
import { DB } from '@core/db/prisma.service';
import { Injectable } from '@nestjs/common';
import { ValuesObjectNotFoundInDatabase } from '@core/errors';

@Injectable()
export class ValuesObjectCache {
  constructor(private cache: CacheService, private prisma: DB) {}

  private async getDataAndCache<T>(
    key: string,
    type: 'role' | 'gender' | 'region',
    id: number,
  ): Promise<T> {
    const db = {
      role: this.prisma.role,
      gender: this.prisma.gender,
      region: this.prisma.region,
    };

    const cachedData = this.cache.get<T>(key);

    if (!cachedData) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      const res = await db[type].findFirst({
        where: { id },
      });

      if (!res) {
        throw new ValuesObjectNotFoundInDatabase({
          message: `values_object_[${type}]_not_found_in_database_`,
          metadata: {
            cacheKey: key,
            table: type,
            tableId: id,
          },
        });
      }

      this.cache.set<T>(key, res);

      return res as T;
    }

    return cachedData;
  }

  public getGender(genderId: number): Promise<Gender> {
    return this.getDataAndCache<Gender>(
      `gender_${genderId}`,
      'gender',
      genderId,
    );
  }

  public getRole(roleId: number): Promise<Role> {
    return this.getDataAndCache<Role>(`role_${roleId}`, 'role', roleId);
  }

  public getRegion(regionId: number): Promise<Region> {
    return this.getDataAndCache<Region>(
      `region_${regionId}`,
      'region',
      regionId,
    );
  }
}
