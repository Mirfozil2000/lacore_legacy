import axios, { AxiosError } from "axios";

import { isModelRejected } from "./helpers";
import { TransportConstants } from "./transport";
import {
    Additional,
    ClientCheckIsErrorProps,
    ClientConfig,
    ClientModel,
    ClientRetryProps,
    Errors,
    Response,
    States,
} from "./types";

export class ClientTransport {
    constructor(readonly config: ClientConfig) {
        this.config = config;
    }

    headers = {
        "Content-Type": "application/json",
    };

    async request<ModelsResponse extends Response[]>(
        models: ClientModel[],
        { maxTime, retry }: Additional = { maxTime: undefined }
    ): Promise<ModelsResponse> {
        const result = await this.send(models, maxTime);

        const resArray = await this.checkIsError({ result, retry, models });

        return resArray as ModelsResponse;
    }

    async send(models: ClientModel[], maxTime?: number): Promise<Response[]> {
        const signal =
            typeof maxTime === "number"
                ? AbortSignal.timeout(maxTime)
                : undefined;

        try {
            const query: string = models
                .map(({ name }: { name: string }) => name)
                ?.join(",");

            const result = await axios.post(
                this.config.url,
                { models },
                { headers: this.headers, params: { models: query }, signal }
            );

            return result.data;
        } catch (error) {

            return Array(models.length).map(() => ({
                ...this.defineAndReturnError(error as Response | AxiosError),
            }));
        }
    }

    async checkIsError({ result, models, retry }: ClientCheckIsErrorProps) {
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

    checkIfHasNoAuthError(result: Response[]) {
        for (const response of result) {
            if (
                isModelRejected(response) &&
                response.error.code === TransportConstants.NO_AUTH_CODE
            ) {
                return true;
            }
        }

        return false;
    }

    async retryFunc({ models, retry }: ClientRetryProps): Promise<Response[]> {
        let result: Response[] = [];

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

    canRetry(result: Response[], retry: number | undefined) {
        return Boolean(
            result?.[0] &&
                isModelRejected(result?.[0]) &&
                result?.[0]?.error.code === Errors.NETWORK &&
                retry
        );
    }

    logout() {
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
}
