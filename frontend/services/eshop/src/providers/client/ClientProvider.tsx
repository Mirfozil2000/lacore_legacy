"use client";

import React from "react";

import { config } from "@/entities/config";

export type ClientProviderProps = {
  isMobile: boolean;
  isAuth: boolean;
};

export function ClientProvider({ children, isMobile, isAuth }: React.PropsWithChildren<ClientProviderProps> ){
  config.isMobile = isMobile;
  config.isAuth = isAuth;

  return children;
};
