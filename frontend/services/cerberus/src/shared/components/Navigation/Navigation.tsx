"use client";

import { FC, useMemo } from "react";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import { config } from "@/entities/config";
import { LINKS, LinksTranslate } from "@/entities/routing";
import { cn } from "@/shared/utils";

export const mainPageRoutes = [
  { label: LinksTranslate[LINKS.HOME], path: LINKS.HOME },
  { label: LinksTranslate[LINKS.ACCOUNT], path: LINKS.ACCOUNT },
];

export const authRoutes = [
  { label: LinksTranslate[LINKS.LOGIN], path: LINKS.LOGIN },
  { label: LinksTranslate[LINKS.REGISTRATION], path: LINKS.REGISTRATION },
];

type LinksComponentsProps = {
  label: string;
  path: string;
};

const LinksComponents: FC<LinksComponentsProps> = ({ label, path }) => {
  const pathName = usePathname();
  const searchParams = useSearchParams();

  const isChosen = useMemo<boolean>(
    () => (path === "/" ? pathName === path : pathName.startsWith(path)),
    [pathName, path]
  );

  const url = useMemo(() => {
    const urlWithParams = new URL(path, config.urls.cerber.front);

    for (const [key, value] of searchParams) {
      urlWithParams.searchParams.set(key, value);
    }

    return urlWithParams.toString();
  }, [path, searchParams]);

  return (
    <Link
      className={cn(
        "px-6 py-2 h-[40px] w-[165px] text-center font-medium rounded-full",
        isChosen && "bg-primary"
      )}
      href={url}
    >
      {label}
    </Link>
  );
};

export const Navigation: FC = () => {
  const pathname = usePathname();

  const tabs = useMemo(() => {
    if (pathname === LINKS.ACCOUNT || pathname === LINKS.HOME) {
      return mainPageRoutes;
    } else {
      return authRoutes;
    }
  }, [pathname]);

  return (
    <nav className="box-border bg-white flex justify-between items-center rounded-full p-2 mb-3 w-[350px]">
      {tabs.map(({ label, path }) => (
        <LinksComponents key={path} label={label} path={path} />
      ))}
    </nav>
  );
};
