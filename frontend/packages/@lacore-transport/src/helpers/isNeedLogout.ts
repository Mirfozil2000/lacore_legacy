import { BaseNeedLogoutResponse, Response, States } from "../types";

export function isNeedLogout(
    response: Response
): response is BaseNeedLogoutResponse {
    return response && response?.state === States.Logout;
}
