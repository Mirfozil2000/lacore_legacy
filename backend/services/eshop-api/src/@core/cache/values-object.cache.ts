import { CacheService } from "./cache.service";
import {
  Catalog,
  Currency,
  Gender,
  Region,
  Role,
  Series,
  Status,
} from "@prisma/client";
import { DB } from "@core/db/prisma.service";
import { Injectable } from "@nestjs/common";
import { ValuesObjectNotFoundInDatabase } from "@core/errors";
import { RU_REGION_ID } from "@lib/constants";

@Injectable()
export class ValuesObjectCache {
  constructor(private cache: CacheService, private prisma: DB) {}

  private async getDataAndCache<T>(
    key: string,
    type:
      | "role"
      | "gender"
      | "region"
      | "series"
      | "catalog"
      | "currency"
      | "status",
    id: number
  ): Promise<T> {
    const db = {
      role: this.prisma.role,
      gender: this.prisma.gender,
      region: this.prisma.region,
      series: this.prisma.series,
      catalog: this.prisma.catalog,
      currency: this.prisma.currency,
      status: this.prisma.status,
    };

    const cachedData = this.cache.get<T>(key);
    this.prisma.region.findUnique({ where: { id: RU_REGION_ID } });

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
      "gender",
      genderId
    );
  }

  public getRole(roleId: number): Promise<Role> {
    return this.getDataAndCache<Role>(`role_${roleId}`, "role", roleId);
  }

  public getRegion(regionId: number): Promise<Region> {
    return this.getDataAndCache<Region>(
      `region_${regionId}`,
      "region",
      regionId
    );
  }

  public getSeries(seriesId: number): Promise<Series> {
    return this.getDataAndCache<Series>(
      `series_${seriesId}`,
      "series",
      seriesId
    );
  }

  public getCatalog(catalogId: number): Promise<Catalog> {
    return this.getDataAndCache<Catalog>(
      `catalog_${catalogId}`,
      "catalog",
      catalogId
    );
  }

  public getCurrency(currencyId: number): Promise<Currency> {
    return this.getDataAndCache<Currency>(
      `currency_${currencyId}`,
      "currency",
      currencyId
    );
  }

  public getStatus(statusId: number): Promise<Status> {
    return this.getDataAndCache<Status>(
      `status_${statusId}`,
      "status",
      statusId
    );
  }
}
