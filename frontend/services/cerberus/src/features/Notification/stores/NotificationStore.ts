import { createEvent, createStore } from "effector";

interface Notification {
    message: string;
    type: "success" | "error";
    id: number;
}
export interface CreateNotificationProps {
    message: string;
    type: "success" | "error";
    skipIfExist?: boolean;
}

export const $notifications = createStore<Notification[]>([]);
export const createNotification = createEvent<CreateNotificationProps>();
export const deleteNotificationById = createEvent<number>();

$notifications.on(createNotification, (state, newNotification) => {
    if (!newNotification?.message) return state;

    if (
        !newNotification.skipIfExist ||
        (!state.length && newNotification.skipIfExist)
    ) {
        return [...state, { ...newNotification, id: state.length }];
    }

    return state;
});

$notifications.on(deleteNotificationById, (state, notificationId) =>
    state.filter((elem) => elem.id !== notificationId)
);
