import "./globals.css";
import { Manrope } from "next/font/google";

import { config } from "@/entities/config";
import { isMobile } from "@/entities/config/isMobile";
import { CentredLayout } from "@/layouts";
import { Providers } from "@/providers";
import { authUserOnServer } from "@server/features/auth-user-on-server";

const inter = Manrope({
  subsets: ["latin"],
});

export const metadata = {
  title: "Lacore Аккаунт",
  description: "Управление аккаунтом Lacore",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const response = await authUserOnServer();

  config.isMobile = isMobile();
  config.isAuth = Boolean(response);

  return (
    <html lang="ru">
      <head>
        <script
          src="https://cdn.jsdelivr.net/gh/cdek-it/widget@latest/dist/cdek-widget.umd.js"
          type="text/javascript"
          defer
        />
        <script
          src="https://api-maps.yandex.ru/2.1/?apikey=dd50e5b3-7f93-4916-9f9e-27ce1f0582a1&lang=ru_RU"
          type="text/javascript"
          defer
        />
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
          clientProvider={{
            isMobile: config.isMobile,
            isAuth: Boolean(response),
          }}
          guardProvider={{
            isAuth: Boolean(response),
          }}
        >
          <CentredLayout>{children}</CentredLayout>
        </Providers>
      </body>
    </html>
  );
}
