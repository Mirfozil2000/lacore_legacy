import { createEvent, createStore } from "effector";

import type { CreateNotificationProps } from "@/features/Notification/stores/NotificationStore";

export type BaseError = CreateNotificationProps | null;

export const createField = <Value, Error>(defaultValue: Value) => {
    const $value = createStore(defaultValue);
    const $error = createStore<Error | null>(null);
    const $set = createEvent<string>();

    $error.on($set, (err) => err ? null : undefined);

    return [$value, $set, $error] as const;
};
