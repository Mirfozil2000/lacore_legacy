import * as jwt from 'jsonwebtoken';
import { getParamsFromHeader } from './get-params-from-header';
import {
  AuthorizationException,
  SessionNotProvidedException,
} from '../exception/models.exception';
import { BASE_CONFIG } from '@config/base';

export function checkAuth({
  accessToken,
  refreshToken,
  session,
}: ReturnType<typeof getParamsFromHeader>): void {
  if (!session) {
    throw new SessionNotProvidedException({
      message: 'session_not_provided',
    });
  }

  if (!accessToken && !refreshToken) {
    throw new AuthorizationException({
      message: 'access_token_not_provided',
    });
  }

  try {
    jwt.verify(accessToken, BASE_CONFIG.JWT_TOKEN);
    jwt.verify(session, BASE_CONFIG.SESSION_TOKEN);
  } catch (err) {
    throw new AuthorizationException({
      message: 'invalid_tokens',
    });
  }
}
