"use client";

import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";

import { config } from "@/entities/config";
import { NotificationsProvider } from "@/features/Notification/NotificationsProvider";

import { AuthProviderProps, AuthProvider } from "./auth";
import { GuardProvider, GuardProvidersProps } from "./guard/GuardProviders";

type ProvidersProps = {
  guardProvider: GuardProvidersProps;
  authProvider: AuthProviderProps
};

export function Providers({
  children,
  guardProvider,
  authProvider,
}: React.PropsWithChildren<ProvidersProps>) {
  return (
    <AuthProvider {...authProvider}>
      <GuardProvider {...guardProvider}>
        <GoogleReCaptchaProvider reCaptchaKey={config.recaptchaToken}>
          <NotificationsProvider />
          {children}
        </GoogleReCaptchaProvider>
      </GuardProvider>
    </AuthProvider>
  );
}
