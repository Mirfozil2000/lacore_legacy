import { AxiosError } from "axios";

import { isModelRejected } from "./helpers";
import {
    Additional,
    CheckIsErrorProps,
    Config,
    Errors,
    Model,
    Response,
    RetryProps,
    States,
} from "./types";

export enum TransportConstants {
    SESSION_ID = "sessionid",
    REFRESH_TOKEN = "accesstoken",
    ACCESS_TOKEN = "refreshtoken",
    NO_AUTH_CODE = "AUTHORIZATION.AUTHORIZATION_EXCEPTION",
}

export class Transport {
    constructor(readonly config: Config) {
        this.config = config;
    }

    headers = {
        "Content-Type": "application/json",
        [TransportConstants.SESSION_ID]: "",
        [TransportConstants.REFRESH_TOKEN]: "",
        [TransportConstants.ACCESS_TOKEN]: "",
    };

    async headersHandler() {
        const sessionid = await this.config.getCookie(
            TransportConstants.SESSION_ID
        );
        const accesstoken = await this.config.getCookie(
            TransportConstants.REFRESH_TOKEN
        );
        const refreshtoken = await this.config.getCookie(
            TransportConstants.ACCESS_TOKEN
        );

        this.headers = { ...this.headers, sessionid, accesstoken, refreshtoken };
    }

    async request<ModelsResponse extends Response[]>(
        models: Model[],
        { maxTime, retry, useServerOnly }: Additional = { maxTime: 5000 }
    ): Promise<ModelsResponse> {
        await this.headersHandler();

        let result = await this.send(models, maxTime);

        const isHasNoAuthError = this.checkIfHasNoAuthError(result);

        if (isHasNoAuthError) {
            const isSuccessAuth = await this.config.tryAuthUser();

            /**
             * Нужна для кейса, когда на фронтбэке сразу ходим на бэк за данными
             * без помощи клиента и в данном кейсе (спасибо Nextjs) - не получается на сервере при первом запроса
             * обновить кукисы, чтоб там проставить токены или сделать logout
             * вот и пробрасываем в ответ траспортом новые состояния для фронбэка (только в кейсе первого запроса)
             */
            if (useServerOnly) {
                return [
                    {
                        state: isSuccessAuth
                            ? States.NeedUpdateTokens
                            : States.Logout,
                        data: isSuccessAuth
                            ? {
                                  ...isSuccessAuth,
                              }
                            : undefined,
                    },
                ] as ModelsResponse;
            }

            if (isSuccessAuth) {
                await this.headersHandler();
                const modelsForReAuth = models.filter(({ name }) => {
                    const resp = result[name];
                    return (
                        isModelRejected(resp) &&
                        resp.error.code === TransportConstants.NO_AUTH_CODE
                    );
                });
                const resultWhenWasNotAuth = await this.send(
                    modelsForReAuth,
                    maxTime
                );

                result = { ...result, ...resultWhenWasNotAuth };
            } else {
                this.logout();
                return this.objectToArray(result, models) as ModelsResponse;
            }
        }

        const resObj = await this.checkIsError({ result, retry, models });

        return this.objectToArray(resObj, models) as ModelsResponse;
    }

    async send(
        models: Model[],
        maxTime?: number
    ): Promise<Record<string, Response>> {
        const signal =
            typeof maxTime === "number"
                ? AbortSignal.timeout(maxTime)
                : undefined;

        try {
            const query = new URLSearchParams({
                models: models
                    .map(({ name }: { name: string }) => name)
                    ?.join(","),
            });

            const result = await fetch(
                `${this.config.url}?${query.toString()}`,
                {
                    body: JSON.stringify({ ...this.arrayToObject(models) }),
                    method: "POST",
                    headers: {
                        ...this.headers,
                    },
                    signal,
                }
            );

            if (!result.ok) {
                this.config.logger?.log({
                    message: 'result not ok! server',
                    result,
                });
                throw new AxiosError("Network error");
            }

            try {
                return await result.json();
            } catch (_jsonError) {
                throw new AxiosError("json_parse_error");
            }
        } catch (error) {
            this.config.logger?.log({
                message: 'error on catch fetch -> ',
                error,
            });
            const returnedError = this.defineAndReturnError(
                error as Response | AxiosError
            );

            const errorObj: Record<string, Response> = {};
            for (let i = 0; i < models.length; i++) {
                errorObj[models[i].name] = returnedError;
            }

            return errorObj;
        }
    }

    async checkIsError({ result, models, retry }: CheckIsErrorProps) {
        const shouldLogout = this.checkIfHasNoAuthError(result);

        if (shouldLogout) {
            this.logout();
            return result;
        }
        if (this.canRetry(result, retry) && retry) {
            return this.retryFunc({ models, retry });
        }

        return result;
    }

    checkIfHasNoAuthError(result: Record<string, Response>) {
        for (const response of Object.values(result)) {
            if (
                isModelRejected(response) &&
                response.error.code === TransportConstants.NO_AUTH_CODE
            ) {
                return true;
            }
        }

        return false;
    }

    async retryFunc({
        models,
        retry,
    }: RetryProps): Promise<Record<string, Response>> {
        let result: Record<string, Response>;

        do {
            result = await this.send(models);
            retry -= 1;
        } while (this.canRetry(result, retry));

        const checkedRes = await this.checkIsError({
            result,
            models,
        });
        return checkedRes;
    }

    canRetry(result: Record<string, Response>, retry: number | undefined) {
        const firstItem = Object.values(result)[0];
        return Boolean(
            firstItem &&
                isModelRejected(firstItem) &&
                firstItem?.error.code === Errors.NETWORK &&
                retry
        );
    }

    async logout() {
        this.config.logout();
        this.config?.logger?.log({
            state: States.Error,
            error: { code: "LOGOUT", message: "logout" },
        });
    }

    defineAndReturnError(response: Response | AxiosError) {
        let returnedError: Response;

        if (response instanceof AxiosError) {
            returnedError = {
                state: States.Error,
                error: { code: Errors.NETWORK, message: "axios_error" },
            };
        } else if (
            isModelRejected(response) &&
            response?.error?.code &&
            response?.error?.message
        ) {
            const { code, message } = response.error;
            returnedError = { state: States.Error, error: { code, message } };
        } else {
            returnedError = {
                state: States.Error,
                error: { code: "uncaught", message: "internal_error" },
            };
        }
        this.config?.logger?.log(returnedError);
        return returnedError;
    }

    arrayToObject(models: Model[]) {
        return models.reduce((acc: Record<string, unknown>, elem) => {
            acc[elem.name] = elem.params || {};

            return acc;
        }, {});
    }

    objectToArray(responses: Record<string, Response>, models: Model[]) {
        const checkedResponses: Record<string, Response> = {};

        models.forEach(({ name }: Model) => {
            if (responses && !responses[name]) {
                checkedResponses[name] = {
                    state: States.Error,
                    error: { code: "NOT_FOUND", message: "NOT_FOUND" },
                };
            } else {
                checkedResponses[name] = responses[name];
            }
        });

        const array: Response[] = [];
        models?.forEach(({ name }: { name: string }) => {
            array.push(checkedResponses[name]);
        });

        return array;
    }
}
