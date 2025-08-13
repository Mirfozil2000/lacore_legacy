import "./globals.css";
import { Manrope } from "next/font/google";

import { HomePageLayout } from "@/layouts";
import { Providers } from "@/providers";
import { authUserOnServer } from "@server/features/auth-user-on-server";

const inter = Manrope({
  subsets: ["latin"],
});

export const metadata = {
  title: "Lacore | Аккаунт",
  description: "Управление аккаунтом Lacore",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const response = await authUserOnServer();

  return (
    <html lang="ru">
      <head>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/favicon/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon/favicon-16x16.png"
        />
        <link rel="manifest" href="/favicon/site.webmanifest" />
      </head>
      <body className={inter.className} style={{ fontSize: "16px" }}>
        <Providers
          authProvider={{
            action: response,
          }}
          guardProvider={{ isAuth: Boolean(response) }}
        >
          <HomePageLayout>{children}</HomePageLayout>
        </Providers>
      </body>
    </html>
  );
}
