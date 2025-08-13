export interface Config {
    url: string;
    getCookie: (cookieName: string) => Promise<string>;
    tryAuthUser: () => Promise<{
        accessToken: string;
        refreshToken: string;
    } | null>;
    logout: () => void;
    logger?: { log: (...args: unknown[]) => void };
}

export interface ClientConfig {
    url: string;
    logout: () => void;
    logger?: { log: (...args: unknown[]) => void };
}

export enum Services {
    CERBER = "cerber",
    ESHOP = "eshop",
}

export enum States {
    Success = "success",
    Error = "error",
    NeedUpdateTokens = 'need_update_tokens',
    Logout = 'logout',
}

export enum Errors {
    NETWORK = "ERR_NETWORK"
}

export interface Model {
    name: string;
    params?: Record<string, unknown>;
}

export interface ClientModel {
    name: string;
    params?: {
        data: Record<string, unknown>;
        service: Services;
    };
}

export type BaseErrorResponse = {
    state: States.Error;
    error: { code: string; message: string; details?: Record<string, unknown> };
};

export interface BaseSuccessResponse {
    state: States.Success;
    data?: Record<string, unknown>;
}

export interface BaseNeedUpdateTokensResponse {
    state: States.NeedUpdateTokens;
    data: {
        accessToken: string;
        refreshToken: string;
    };
}

export interface BaseNeedLogoutResponse {
    state: States.Logout;
    data?: Record<string, unknown>;
}

export type Additional = {
    maxTime?: number;
    retry?: number;
    useServerOnly?: boolean;
};

export type Response = BaseErrorResponse | BaseSuccessResponse | BaseNeedUpdateTokensResponse | BaseNeedLogoutResponse;

export type CheckIsErrorProps = {
    result: Record<string, Response>;
    models: Array<Model>;
    retry?: number;
};

export type ClientCheckIsErrorProps = {
    result: Response[];
    models: Array<ClientModel>;
    retry?: number;
};

export type RetryProps = {
    models: Array<Model>;
    retry: number;
};

export type ClientRetryProps = {
    models: Array<ClientModel>;
    retry: number;
};

export interface GetNewTokensResponse {
    state: "success";
    data: {
        "get-tokens": {
            data: {
                a_t: string;
                r_t: string;
            };
        };
    };
}
