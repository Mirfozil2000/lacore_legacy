export interface CredentialEntityProps {
  refreshToken: string;
  session: string;
  userId: number;
}

export interface CreateCredentialEntityProps {
  id?: number;
  session: string;
  userId?: number;
  payload?: Record<string, unknown>;
}
