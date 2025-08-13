import { Injectable } from '@nestjs/common';
import { CredentialEntity } from '@core/domain/entities';
import { RepositoryBase } from '@lib/domain/repository.base';
import { CredentialMapper } from './credential.mapper';
import { DB } from '@core/db/prisma.service';
import { Guard } from '@lib/guard';
import { CannotCreateDbRecord, CannotUpdateDbRecord } from '@lib/exception';

@Injectable()
export class CredentialRepository implements RepositoryBase<CredentialEntity> {
  constructor(private prisma: DB, private mapper: CredentialMapper) {}

  public async findByUserId(userId: number): Promise<CredentialEntity[]> {
    const result = await this.prisma.credentials.findMany({
      where: {
        user_id: userId,
      },
    });

    const entites = await Promise.all(
      result.map((item) => this.mapper.toEntity(item)),
    );

    return entites;
  }

  public async delete(id: number): Promise<boolean> {
    const result = await this.prisma.credentials.delete({
      where: { id },
    });

    return Boolean(result);
  }

  public async create(entity: CredentialEntity): Promise<CredentialEntity> {
    const dbRecord = this.mapper.toDatabase(entity);

    const result = await this.prisma.credentials.create({
      data: dbRecord,
    });

    if (result && !Guard.isEmpty(result)) {
      return this.mapper.toEntity(result);
    }

    throw new CannotCreateDbRecord({
      message: 'cannot_create_credential',
      metadata: dbRecord,
    });
  }

  public async update(entity: CredentialEntity): Promise<CredentialEntity> {
    const databaseObject = this.mapper.toDatabase(entity);

    const result = await this.prisma.credentials.update({
      where: { id: databaseObject.id },
      data: databaseObject,
    });

    if (result && !Guard.isEmpty(result)) {
      return this.mapper.toEntity(result);
    }

    throw new CannotUpdateDbRecord({
      message: 'cannot_update_credential',
      metadata: databaseObject,
    });
  }
}
