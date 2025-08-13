import { BaseNeedUpdateTokensResponse, Response, States } from "../types";

export function isNeedUpdateTokens(
    response: Response
): response is BaseNeedUpdateTokensResponse {
    return response && response?.state === States.NeedUpdateTokens;
}
