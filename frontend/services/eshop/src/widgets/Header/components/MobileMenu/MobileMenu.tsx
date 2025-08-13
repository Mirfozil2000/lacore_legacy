"use client";

import { FC, TouchEvent, useCallback, useMemo, useState } from "react";

import { BurgerIcon, Button, ChevronRight } from "@lacore/components";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  CatalogSlug,
  CatalogTranslation,
  catalogList,
} from "@/entities/catalog";
import { config } from "@/entities/config";
import { LINKS, catalogLinks } from "@/entities/routing";
import { cn } from "@/shared/utils";

import { LanguageSelect } from "../LanguageSelect";

function makeLinksOptions(links: CatalogSlug[]) {
  return links.map((slug) => ({
    title: CatalogTranslation[slug],
    link: LINKS.CATALOG + catalogLinks[slug],
  }));
}

const MIN_SWIPE_DISTANCE = 80;
const authUrl = new URL("/login", config.urls.cerber.front);

export const MobileMenu: FC<{ isScrolled: boolean }> = ({ isScrolled }) => {
  const pathname = `${config.urls.eshop.front}/${usePathname()}`;
  authUrl.searchParams.set("retpath", pathname);

  const menuLinks = useMemo(
    () =>
      config.isAuth
        ? [
            { title: "Личный кабинет", link: LINKS.PERSONAL },
            ...makeLinksOptions(catalogList),
          ]
        : [
            // { title: "Авторизация / Регистрация", link: String(authUrl) },
            {
              title: "Авторизация / Регистрация",
              link: String("https:lk.lacore.one/login"),
            },
            { title: "Стать партнером", link: LINKS.BECOME_PARTNER },
            ...makeLinksOptions(catalogList),
          ],
    []
  );
  const [isOpened, setIsOpened] = useState(false);

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const onTouchStart = useCallback((e: TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientY);
  }, []);

  const onTouchMove = useCallback(
    (e: TouchEvent) => setTouchEnd(e.targetTouches[0].clientY),
    []
  );

  const onTouchEnd = useCallback(() => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isSwipeUp = distance > MIN_SWIPE_DISTANCE;
    if (isSwipeUp) setIsOpened(false);
  }, [touchStart, touchEnd]);

  const changeOpenedStatus = useCallback(() => {
    setIsOpened((prev) => !prev);
  }, []);

  const close = useCallback(() => {
    setIsOpened(false);
  }, []);

  return (
    <>
      <div className="sLaptop:hidden">
        <Button
          onClick={changeOpenedStatus}
          className="w-[40px] h-[40px] sPhone:mr-[12px]"
          variant={"ghost"}
          size={"icon"}
        >
          <BurgerIcon />
        </Button>
      </div>
      <div
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        className={cn(
          "sLaptop:hidden",
          isOpened ? "max-sLaptop:block" : "hidden",
          "absolute left-0 transition-all duration-100 w-full h-screen bg-[#372d28b3]",
          isScrolled ? "top-[64px]" : "top-[96px]"
        )}
      >
        <div className="bg-white max-bPhone:w-full max-bPhone:h-screen w-3/6 px-6 pt-6 pb-[40px]">
          {menuLinks.map(({ title, link }) => (
            <Link
              onClick={close}
              href={link}
              key={link}
              className="block px-3 py-4 border-b-2 border-primary"
            >
              <div className="flex items-center justify-between">
                <p>{title}</p>
                <ChevronRight />
              </div>
            </Link>
          ))}
          <div className="items-center justify-end hidden mt-6 max-sTablet:flex">
            <p className="w-max">Язык:</p>
            <LanguageSelect />
          </div>
        </div>
      </div>
    </>
  );
};
