"use client";

import { useEffect, useState } from "react";

import {
  Button,
  CatalogtIcon,
  SearchIcon,
  LogoIcon,
  UserIcon,
  AccountIcons,
  ShoppingBagIcon,
  TooltipTrigger,
  TooltipContent,
  Tooltip,
  TooltipProvider,
  Badge,
} from "@lacore/components";
import { useUnit } from "effector-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { $cartCount, getCartCountAndPoints } from "@/entities/cart";
import { config } from "@/entities/config";
import * as routing from "@/entities/routing";
import { $user } from "@/entities/user";
import { LinkButton, AuthorizeButton } from "@/shared/components";

import style from "./Header.module.css";
import { MobileMenu } from "../MobileMenu";

export const Header: React.FC = () => {
  const isAuth = config.isAuth;
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartCount, user] = useUnit([$cartCount, $user]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isAuth && pathname !== routing.LINKS.CART) getCartCountAndPoints();
  }, [isAuth, pathname]);

  return (
    <>
      <div
        className={
          isScrolled ? "h-[64px] bg-secondary" : "h-[96px] bg-secondary"
        }
      />
      <div
        className={`fixed flex items-center w-full left-0  bg-card  top-0 transition-all duration-100 ease-in-out z-[10000] ${
          isScrolled
            ? "h-[64px] shadow-base p-6 py-2 transition-shadow"
            : "h-[96px] p-6"
        }`}
      >
        <div className="max-w-[1224px] w-full flex justify-between items-center m-auto">
          <div className="flex items-center w-[150px] sLaptop:w-[430px]">
            <div className="flex items-start gap-[var(--padding-for-circle, 12px)]">
              <MobileMenu isScrolled={isScrolled} />
              <LinkButton
                href={routing.LINKS.CATALOG}
                className="gap-[8px] mr-[12px] hidden sLaptop:flex"
                variant={"ghost"}
                leftIcon={<CatalogtIcon />}
              >
                Каталог
              </LinkButton>
              <Button className="gap-[8px]" variant={"ghost"}>
                <SearchIcon />
                <p className="max-sTablet:hidden">Поиск</p>
              </Button>
            </div>
          </div>
          <Link href={routing.LINKS.MAIN} className={style.LogoIconSize}>
            <LogoIcon />
          </Link>
          <div className="flex items-center justify-end w-[150px] sLaptop:w-[430px]">
            {isAuth ? (
              <>
                <LinkButton
                  className="gap-[8px] mr-[12px] hidden sLaptop:flex w-max"
                  variant={"ghost"}
                  href={routing.LINKS.PERSONAL}
                >
                  <UserIcon />
                  {`Здравствуйте, ${user?.name} (${user?.uid})`}
                </LinkButton>
                <LinkButton
                  className="gap-[8px] mr-[12px] hidden sLaptop:flex"
                  variant={"ghost"}
                  href={routing.LINKS.LOGOUT}
                >
                  <AccountIcons />
                  Выйти
                </LinkButton>
              </>
            ) : (
              <>
                <LinkButton
                  className="gap-[8px] mr-[12px] hidden sLaptop:flex"
                  variant={"ghost"}
                  href={routing.LINKS.BECOME_PARTNER}
                >
                  <UserIcon />
                  Стать партнером
                </LinkButton>
                <AuthorizeButton
                  className="gap-[8px] mr-[12px] hidden sLaptop:flex"
                  variant={"ghost"}
                >
                  <AccountIcons />
                  Войти
                </AuthorizeButton>
              </>
            )}

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href={routing.LINKS.CART}>
                    <Button
                      className="flex justify-center items-center gap-[8px] w-[40px] h-[40px] relative"
                      variant={"ghost"}
                      size={"icon"}
                    >
                      {cartCount > 0 && (
                        <Badge
                          bgColor="primary"
                          size="sm"
                          className="absolute right-[-18px] top-[-2px]"
                        >
                          {cartCount}
                        </Badge>
                      )}

                      <ShoppingBagIcon />
                    </Button>
                  </Link>
                </TooltipTrigger>

                <span className="cursor-pointer">
                  <TooltipContent>Корзина</TooltipContent>
                </span>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </div>
    </>
  );
};
