import { TokenVerifyEntity } from '@core/domain/entities';
import { RepositoryBase } from '@lib/domain/repository.base';
import { Injectable } from '@nestjs/common';
import { TokenVerifyMapper } from './token-verify.mapper';
import { Guard } from '@lib/guard';
import { CannotCreateDbRecord, CannotUpdateDbRecord } from '@lib/exception';
import { DB } from '@core/db/prisma.service';

@Injectable()
export class TokenVerifyRepository
  implements RepositoryBase<TokenVerifyEntity>
{
  constructor(private prisma: DB, private mapper: TokenVerifyMapper) {}

  public async findOneByUid(uid: string): Promise<TokenVerifyEntity> {
    const result = await this.prisma.verifyTokens.findFirst({
      where: { uid },
    });

    if (!result || Guard.isEmpty(result)) {
      return null;
    }

    return this.mapper.toEntity(result);
  }

  public async create(entity: TokenVerifyEntity): Promise<TokenVerifyEntity> {
    const databaseObject = this.mapper.toDatabase(entity);

    const result = await this.prisma.verifyTokens.create({
      data: databaseObject,
    });

    if (result && !Guard.isEmpty(result)) {
      return this.mapper.toEntity(result);
    }

    throw new CannotCreateDbRecord({
      message: 'cannot_create_token_verify',
      metadata: databaseObject,
    });
  }

  public async deleteByToken(token: string): Promise<boolean> {
    const result = await this.prisma.verifyTokens.deleteMany({
      where: { token },
    });

    return Boolean(result);
  }

  public async deleteByTokenSafe(token: string): Promise<boolean> {
    try {
      // тут дожидаемся промиса, чтоб попасть в catch
      // в случае ошибки
      return await this.deleteByToken(token);
    } catch (err) {
      return false;
    }
  }

  public async deleteByUid(uid: string): Promise<boolean> {
    const result = await this.prisma.verifyTokens.delete({
      where: { uid },
    });

    return Boolean(result);
  }

  public async update(entity: TokenVerifyEntity): Promise<TokenVerifyEntity> {
    const databaseObject = this.mapper.toDatabase(entity);

    const result = await this.prisma.verifyTokens.update({
      where: { id: databaseObject.id },
      data: databaseObject,
    });

    if (result && !Guard.isEmpty(result)) {
      return this.mapper.toEntity(result);
    }

    throw new CannotUpdateDbRecord({
      message: 'cannot_update_token_verify',
      metadata: databaseObject,
    });
  }
}
