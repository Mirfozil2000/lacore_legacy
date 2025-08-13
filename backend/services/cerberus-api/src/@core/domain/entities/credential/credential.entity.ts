import * as jwt from 'jsonwebtoken';
import { Entity } from '@lib/domain/entity.base';
import {
  CredentialEntityProps,
  CreateCredentialEntityProps,
} from './credential.type';
import { ArgumentNotProvidedException } from '@lib/exception';
import { TokenVerifyEntity } from '../token-verify/token-verify.entity';
import { BASE_CONFIG } from '@config/base';

export class CredentialEntity extends Entity<CredentialEntityProps> {
  static readonly AT_EXPIRES_IN = '14d';
  static readonly RT_EXPIRES_IN = '30d';

  static create(props: CreateCredentialEntityProps) {
    const refreshToken = CredentialEntity.generateRefreshToken({
      ...props.payload,
      userId: props.userId,
    });

    return new CredentialEntity({
      id: props.id,
      props: {
        session: props.session,
        userId: props.userId,

        refreshToken,
      },
    });
  }

  protected validate(): void {
    if (!this.props.refreshToken || !this.props.session || !this.props.userId) {
      throw new ArgumentNotProvidedException({
        message: 'credential_props_not_provided',
      });
    }

    TokenVerifyEntity.verifyRefreshToken(this.props.refreshToken);
    TokenVerifyEntity.verifySessionToken(this.props.session);
  }

  public generateAccessToken(): string {
    return jwt.sign(
      {
        session: this.props.session,
        userId: this.props.userId,
      },
      BASE_CONFIG.JWT_TOKEN,
      {
        expiresIn: CredentialEntity.AT_EXPIRES_IN,
      },
    );
  }

  public static generateRefreshToken(payload: Record<string, unknown>): string {
    return jwt.sign(
      {
        ...payload,
      },
      BASE_CONFIG.JWT_TOKEN,
      {
        expiresIn: CredentialEntity.RT_EXPIRES_IN,
      },
    );
  }
}
