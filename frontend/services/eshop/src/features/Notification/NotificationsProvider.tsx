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
    <div className="fixed mt-[114px] left-1/2 transform -translate-x-1/2  grid gap-[10px] z-[10000]">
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
