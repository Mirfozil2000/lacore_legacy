"use client"

import React from "react";
import { FC, useEffect, useState } from "react";
import { ErrorIcon } from "../Icons";
export interface NotificationProps {
  message: string;
  deleteMessage: () => void;
  type: "success" | "error";
}
export const Message: FC<NotificationProps> = ({
  message,
  deleteMessage,
  type,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setIsVisible(false);
      deleteMessage();
    }, 3000);
    return () => clearTimeout(timeoutId);
  }, [deleteMessage]);
  if (!isVisible) {
    return null;
  }
  return (
    <div className="flex bg-white border-[2px] border-red rounded-full text-[14px] p-[2px] shadow-[4px_4px_10px_0px_#BABABA] px-[10px] py-[8px]">
      {type === "error" ? <ErrorIcon /> : null}
      {message}
    </div>
  );
};
