export interface TokenVerifyEntityProps {
  token: string;
  uid: string;
}

export interface CreateTokenVerifyEntityProps {
  payload?: Record<string, unknown>;
}
