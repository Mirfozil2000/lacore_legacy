import { Entity } from '@lib/domain/entity.base';
import * as jwt from 'jsonwebtoken';
import type {
  TokenVerifyEntityProps,
  CreateTokenVerifyEntityProps,
} from './token-verify.type';
import { BASE_CONFIG } from '@config/base';
import { ArgumentNotProvidedException } from '@lib/exception';
import { nanoid } from 'nanoid';

/**
 * Домен сущности Токена Верификации
 */
export class TokenVerifyEntity extends Entity<TokenVerifyEntityProps> {
  static DURATION = 10 * 60 * 1000; // 10 минут, столько живет токен

  protected validate(): void {
    if (!this.props.uid) {
      throw new ArgumentNotProvidedException({
        message: 'uid_not_provided',
      });
    }

    if (!this.props.token) {
      throw new ArgumentNotProvidedException({
        message: 'token_not_provided',
      });
    }

    TokenVerifyEntity.verifyToken(this.props.token, BASE_CONFIG.JWT_TOKEN);

    const { uid } = TokenVerifyEntity.payload<{ uid: string }>(
      this.props.token,
    );

    if (this.props.uid !== uid) {
      throw new ArgumentNotProvidedException({
        message: 'uid_not_valid',
      });
    }
  }

  // проверяем токен, что он не мертвый
  private static verifyToken(token: string, secure: string) {
    try {
      jwt.verify(token, secure);
    } catch (err) {
      throw new ArgumentNotProvidedException({
        message: 'token_not_valid',
      });
    }
  }

  static verifyAccessToken(token: string) {
    return TokenVerifyEntity.verifyToken(token, BASE_CONFIG.JWT_TOKEN);
  }

  static verifyRefreshToken(token: string) {
    return TokenVerifyEntity.verifyToken(token, BASE_CONFIG.JWT_TOKEN);
  }

  static verifySessionToken(token: string) {
    return TokenVerifyEntity.verifyToken(token, BASE_CONFIG.SESSION_TOKEN);
  }

  static create(props: CreateTokenVerifyEntityProps) {
    const uid = nanoid(16);
    // создаем новый токен
    const token = jwt.sign(
      {
        ...props.payload,
        uid,
      },
      BASE_CONFIG.JWT_TOKEN,
      {
        algorithm: 'HS256',
        expiresIn: TokenVerifyEntity.DURATION,
      },
    );

    return new TokenVerifyEntity({
      id: null,
      props: {
        token,
        uid,
      },
    });
  }

  static payload<T>(token: string): T {
    try {
      const decoded = jwt.verify(token, BASE_CONFIG.JWT_TOKEN);

      return decoded as T;
    } catch (err) {
      return {} as T;
    }
  }

  public getPayload<T>(): T {
    return TokenVerifyEntity.payload<T>(this.props.token);
  }
}
