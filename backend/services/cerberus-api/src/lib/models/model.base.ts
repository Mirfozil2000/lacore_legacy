import { BASE_STATUS } from '@lib/constants';

export type ModelName = string;

export type RequestHeaders = {
  session: string | null;
  accessToken: string | null;
  refreshToken: string | null;
  userId: number | null;
};

export interface Model<ModelParams, ModelResponse> {
  PRIVATE?: boolean;

  action(params: ModelParams, headers: RequestHeaders): Promise<ModelResponse>;
  validate(params: ModelParams): void;
}

export interface ModelList {
  [key: ModelName]: new (...args: any) => Model<unknown, unknown>;
}

export interface ModelResolved {
  state: BASE_STATUS.SUCCESS;
  data: unknown;
}

export interface ModelRejected {
  state: BASE_STATUS.ERROR;
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
}

export type ModelResponse = ModelResolved | ModelRejected;
