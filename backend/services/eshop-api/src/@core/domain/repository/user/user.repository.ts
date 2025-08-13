import { Users, Prisma } from "@prisma/client";
import { RepositoryBase } from "@lib/domain/repository.base";
import { Injectable } from "@nestjs/common";
import { Guard } from "@lib/guard";
import {
  CannotCreateEntityException,
  CannotUpdateEntityException,
} from "@lib/exception";
import { DB } from "@core/db/prisma.service";
import { UserMapper } from "./user.mapper";
import { UserEntity } from "@core/domain/entity";

@Injectable()
export class UserRepository implements RepositoryBase<UserEntity> {
  constructor(private prisma: DB, private mapper: UserMapper) {}

  private async findOneByParams(
    params: {
      name: keyof Users;
      value: string | number;
    }[]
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

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async create(entity: UserEntity): Promise<UserEntity> {
    throw new CannotCreateEntityException({
      message: "cannot_create_user_in_eshop",
    });
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  public async update(entity: UserEntity): Promise<UserEntity> {
    throw new CannotUpdateEntityException({
      message: "cannot_update_user_in_eshop",
    });
  }

  public async findById(id: number): Promise<UserEntity | null> {
    return this.findOneByParams([{ name: "id", value: id }]);
  }

  public async findUsersBySponsorId(sponsorId: number) {
    return this.prisma.users.findMany({
      where: { sponsor_uid: String(sponsorId) },
      include: {
        UsersPersonalPoints: {
          orderBy: [{ year_month: "desc" }],
        },
      },
    });
  }
}
