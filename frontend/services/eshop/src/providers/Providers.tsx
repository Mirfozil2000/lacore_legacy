"use client";

import { NotificationsProvider } from "@/features/Notification/NotificationsProvider";

import { AuthProviderProps, AuthProvider } from "./auth";
import { ClientProvider, ClientProviderProps } from "./client/ClientProvider";
import { GuardProvider, GuardProvidersProps } from "./guard/GuardProviders";

type ProvidersProps = {
  guardProvider: GuardProvidersProps;
  authProvider: AuthProviderProps
  clientProvider: ClientProviderProps;
};

export function Providers({
  children,
  guardProvider,
  authProvider,
  clientProvider,
}: React.PropsWithChildren<ProvidersProps>) {
  return (
    <AuthProvider {...authProvider}>
      <GuardProvider {...guardProvider}>
        <ClientProvider {...clientProvider}>
          <NotificationsProvider />
          {children}
        </ClientProvider>
      </GuardProvider>
    </AuthProvider>
  );
}
