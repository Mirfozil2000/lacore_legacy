import { Mapper } from "@lib/domain/mapper.base";
import { Injectable } from "@nestjs/common";
import { UsersPersonalPoints } from "@prisma/client";
import {
  UsersPersonalPointsEntity,
  UsersPersonalPointsDbRecord,
  UsresPersonalPointsResponse,
} from "@core/domain/entity";
import { RegionVO } from "@core/domain/values-object";
import { ValuesObjectCache } from "@core/cache/values-object.cache";

type SystemFields = "created_at";

@Injectable()
export class UsersPersonalPointsMapper
  implements
    Mapper<
      UsersPersonalPointsEntity,
      Omit<UsersPersonalPoints, SystemFields>,
      unknown
    >
{
  constructor(private valuesObjectCache: ValuesObjectCache) {}

  toDatabase(entity: UsersPersonalPointsEntity) {
    const props = entity.getProps();

    return {
      id: props.id || undefined,
      region_id: props.region.id,
      user_id: props.userId,
      personal_points: props.personalPoints,
      year_month: props.yearMonth,
    };
  }

  async toEntity(
    dbRecord: UsersPersonalPointsDbRecord
  ): Promise<UsersPersonalPointsEntity> {
    const region = new RegionVO(
      await this.valuesObjectCache.getRegion(dbRecord.region_id)
    );

    return new UsersPersonalPointsEntity({
      props: {
        region,
        userId: dbRecord.user_id,
        personalPoints: dbRecord.personal_points,
        yearMonth: dbRecord.year_month,
        createdAt: dbRecord.created_at,
      },
      id: dbRecord?.id,
    });
  }

  async toResponse(
    entity: UsersPersonalPointsEntity
  ): Promise<UsresPersonalPointsResponse> {
    const region = new RegionVO(
      await this.valuesObjectCache.getRegion(entity?.getProps().region.id)
    );

    return {
      id: entity.getProps().id,
      userId: entity.getProps().userId,
      regionId: region.id,
      regionSlug: region.slug,
      personalPoints: entity.getProps().personalPoints,
      yearMonth: entity.getProps().yearMonth,
      createdAt: entity.getProps().createdAt,
    };
  }
}
