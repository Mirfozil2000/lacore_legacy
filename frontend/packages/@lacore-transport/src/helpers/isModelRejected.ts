import { BaseErrorResponse, Response, States } from "../types";

export function isModelRejected(
    response: Response
): response is BaseErrorResponse {
    return response && response?.state === States.Error;
}
