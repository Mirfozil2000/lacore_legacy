import type { Request } from 'express';
import * as jwt from 'jsonwebtoken';

import { BASE_CONFIG } from '@config/base';

export function getSession(req: Request): string | null {
  const session = req?.header('sessionid') || null;
  try {
    jwt.verify(session, BASE_CONFIG.SESSION_TOKEN);

    return session;
  } catch (err) {
    return null;
  }
}

export function getAccessAndRefreshTokens(req: Request): {
  accessToken: string | null;
  refreshToken: string | null;
} {
  const accessToken = req?.header('accesstoken') || null;
  const refreshToken = req?.header('refreshtoken') || null;

  return { accessToken, refreshToken };
}

export function getParamsFromHeader(req: Request) {
  const session = getSession(req);
  const { accessToken, refreshToken } = getAccessAndRefreshTokens(req);
  let userId: number | null = null;

  try {
    const payload = jwt.verify(accessToken, BASE_CONFIG.JWT_TOKEN) as {
      userId: number;
    };

    userId = payload.userId;
  } catch (_) {}

  return {
    session,
    accessToken,
    refreshToken,
    userId,
  };
}
