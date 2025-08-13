import { BaseSuccessResponse, Response, States } from "../types";

export function isModelResolved(
    response: Response
): response is BaseSuccessResponse {
    return response && response?.state === States.Success;
}
