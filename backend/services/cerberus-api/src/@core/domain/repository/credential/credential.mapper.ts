import { Injectable } from '@nestjs/common';
import { Credentials } from '@prisma/client';
import { CredentialEntity } from '@core/domain/entities';
import { Mapper } from '@lib/domain/mapper.base';

@Injectable()
export class CredentialMapper
  implements Mapper<CredentialEntity, Credentials, unknown>
{
  toDatabase(entity: CredentialEntity): Credentials {
    return {
      refresh_token: entity.getProps().refreshToken,
      session: entity.getProps().session,
      user_id: entity.getProps().userId,
      id: entity.getProps().id ?? undefined,
    } as Credentials;
  }

  async toEntity(dbRecord: Credentials): Promise<CredentialEntity> {
    return new CredentialEntity({
      id: dbRecord.id,
      props: {
        session: dbRecord.session,
        refreshToken: dbRecord.refresh_token,
        userId: dbRecord.user_id,
      },
    });
  }

  toResponse(entity: CredentialEntity): unknown {
    return {
      refreshToken: entity.getProps().refreshToken,
      accessToken: entity.generateAccessToken(),
    };
  }
}
