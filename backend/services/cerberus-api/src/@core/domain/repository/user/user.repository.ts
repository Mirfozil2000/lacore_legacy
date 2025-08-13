import { Users, Prisma } from '@prisma/client';
import { RepositoryBase } from '@lib/domain/repository.base';
import { Injectable } from '@nestjs/common';
import { Guard } from '@lib/guard';
import {
  CannotCreateEntityException,
  CannotUpdateEntityException,
} from '@lib/exception';
import { DB } from '@core/db/prisma.service';
import { UserEntity } from '@core/domain/entities/user/user.entity';
import { UserMapper } from './user.mapper';
import { YearMonth } from '@core/helpers/year-month';

@Injectable()
export class UserRepository implements RepositoryBase<UserEntity> {
  constructor(
    private prisma: DB,
    private mapper: UserMapper,
    private yearMonth: YearMonth,
  ) {}

  private async findOneByParams(
    params: {
      name: keyof Users;
      value: string | number;
    }[],
  ): Promise<UserEntity | null> {
    const where: Prisma.UsersWhereUniqueInput = params.reduce((acc, param) => {
      return {
        ...acc,
        [param.name]: param.value,
      };
    }, {}) as unknown as Prisma.UsersWhereUniqueInput;

    const result = await this.prisma.users.findUnique({
      where,
    });

    if (!result || Guard.isEmpty(result)) {
      return null;
    }

    return this.mapper.toEntity(result);
  }

  public async create(
    entity: UserEntity,
    regionId?: number,
  ): Promise<UserEntity> {
    const databaseObject = this.mapper.toDatabase(entity);

    const result = await this.prisma.users.create({
      data: {
        ...databaseObject,
        Cart: { create: { region_id: regionId } },
        Wallets: {
          create: { region_id: regionId, is_frozen: false, amount: 0 },
        },
        UsersPersonalPoints: {
          create: { region_id: regionId, year_month: +this.yearMonth.now() },
        },
      },
    });

    if (result && !Guard.isEmpty(result)) {
      return this.mapper.toEntity(result);
    }

    throw new CannotCreateEntityException({
      message: 'cannot_create_user',
      metadata: databaseObject,
    });
  }

  public async update(entity: UserEntity): Promise<UserEntity> {
    const databaseObject = this.mapper.toDatabase(entity);

    const result = await this.prisma.users.update({
      where: { id: databaseObject.id },
      data: databaseObject,
    });

    if (result && !Guard.isEmpty(result)) {
      return this.mapper.toEntity(result);
    }

    throw new CannotUpdateEntityException({
      message: 'cannot_update_user',
      metadata: databaseObject,
    });
  }

  public async findById(id: number): Promise<UserEntity | null> {
    return this.findOneByParams([{ name: 'id', value: id }]);
  }

  public async findByUid(uid: string): Promise<UserEntity | null> {
    return this.findOneByParams([{ name: 'uid', value: uid }]);
  }

  public async findByPhone(phone: string): Promise<UserEntity | null> {
    return this.findOneByParams([{ name: 'phonenumber', value: phone }]);
  }

  public async findByEmail(email: string): Promise<UserEntity | null> {
    return this.findOneByParams([{ name: 'email', value: email }]);
  }

  public async findByLogin(login: string): Promise<UserEntity | null> {
    const result = await this.prisma.users.findFirst({
      where: {
        OR: [
          {
            phonenumber: login,
          },
          {
            email: login,
          },
          {
            uid: login,
          },
        ],
      },
    });

    if (!result || Guard.isEmpty(result)) {
      return null;
    }

    return this.mapper.toEntity(result);
  }

  public async getGenderIdBySlug(slug: string): Promise<null | number> {
    const gender = await this.prisma.gender.findUnique({ where: { slug } });

    if (!gender) {
      return null;
    }

    return gender.id;
  }
}
