import { RepositoryBase, Transact } from "@lib/domain/repository.base";
import { Injectable } from "@nestjs/common";
import {
  CannotCreateEntityException,
  CannotUpdateEntityException,
} from "@lib/exception";
import { DB } from "@core/db/prisma.service";
import { UsersPersonalPointsEntity } from "@core/domain/entity";
import { UsersPersonalPointsMapper } from "./users-personal-points.mapper";

@Injectable()
export class UsersPersonalPointsRepository
  implements RepositoryBase<UsersPersonalPointsEntity>
{
  constructor(private prisma: DB, private mapper: UsersPersonalPointsMapper) {}

  public async create(
    entity: UsersPersonalPointsEntity,
    tx?: Transact
  ): Promise<UsersPersonalPointsEntity> {
    const createdRecord = await (tx || this.prisma).usersPersonalPoints.create({
      data: this.mapper.toDatabase(entity),
    });

    if (createdRecord) {
      return this.mapper.toEntity(createdRecord);
    }
    throw new CannotCreateEntityException({
      message: "cannot_create_users_personal_oints",
      metadata: { entity },
    });
  }

  public async update(
    entity: UsersPersonalPointsEntity,
    tx?: Transact
  ): Promise<UsersPersonalPointsEntity> {
    const updatedRecord = await (tx || this.prisma).usersPersonalPoints.create({
      data: {
        ...entity.getProps(),
        user_id: entity.getProps().userId,
        region_id: entity.getProps().region.id,
        year_month: entity.getProps().yearMonth,
      },
    });

    if (updatedRecord) {
      return this.mapper.toEntity(updatedRecord);
    }
    throw new CannotUpdateEntityException({
      message: "cannot_update_users_personal_points",
      metadata: { entity },
    });
  }

  public async findByUserIdAndDate(
    props: {
      userId: number;
      regionId: number;
      yearMonth: number;
    },
    tx?: Transact
  ): Promise<UsersPersonalPointsEntity | null> {
    const dbRecord = await (tx || this.prisma).usersPersonalPoints.findUnique({
      where: {
        UsersPersonalPointsByUserAndYearMonth: {
          user_id: props.userId,
          region_id: props.regionId,
          year_month: props.yearMonth,
        },
      },
    });

    if (dbRecord === null) return null;
    return this.mapper.toEntity(dbRecord);
  }

  public async changeExistingPointsInMonth(
    props: {
      userId: number;
      regionId: number;
      yearMonth: number;
      pointsAmount: number;
      increseOrDesrease: "increment" | "decrement";
    },
    tx?: Transact
  ): Promise<UsersPersonalPointsEntity | null> {
    const dbRecord = await (tx || this.prisma).usersPersonalPoints.update({
      where: {
        UsersPersonalPointsByUserAndYearMonth: {
          user_id: props.userId,
          region_id: props.regionId,
          year_month: props.yearMonth,
        },
      },
      data: {
        personal_points: { [props.increseOrDesrease]: props.pointsAmount },
      },
    });
    if (dbRecord === null) return null;
    return this.mapper.toEntity(dbRecord);
  }
}
