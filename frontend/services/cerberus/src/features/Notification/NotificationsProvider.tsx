"use client";

import { useUnit } from "effector-react";

import { NotificationBadge } from "@/shared/components";

import {
  $notifications,
  deleteNotificationById,
} from "./stores/NotificationStore";

export const NotificationsProvider = () => {
  const notifications = useUnit($notifications);

  return (
    <div className="absolute mt-[88px] left-1/2 transform -translate-x-1/2  grid gap-[10px] ">
      {notifications.map((notification) => (
        <NotificationBadge
          key={notification.id}
          {...notification}
          deleteMessage={deleteNotificationById}
        />
      ))}
    </div>
  );
};
