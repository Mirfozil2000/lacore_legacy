import { TokenVerifyEntity } from '@core/domain/entities';
import { Mapper } from '@lib/domain/mapper.base';
import { Injectable } from '@nestjs/common';
import { VerifyTokens } from '@prisma/client';

@Injectable()
export class TokenVerifyMapper
  implements Mapper<TokenVerifyEntity, VerifyTokens, unknown>
{
  toDatabase(entity: TokenVerifyEntity) {
    const props = entity.getProps();

    return {
      token: props.token,
      uid: props.uid,
      id: props.id ?? undefined,
    } as VerifyTokens;
  }

  async toEntity(dbRecord: VerifyTokens): Promise<TokenVerifyEntity> {
    return new TokenVerifyEntity({
      props: {
        token: dbRecord.token,
        uid: dbRecord.uid,
      },
      id: dbRecord.id,
    });
  }

  toResponse(entity: TokenVerifyEntity) {
    return {
      token: entity.getProps().token,
    };
  }
}
