"use client";

import { FC, useEffect, useRef, useState } from "react";

import { BigLogoIcon, Button } from "@lacore/components";

// import { LINKS } from "@/entities/routing";
import { LinkButton } from "@/shared/components";
import { cn } from "@/shared/utils";

import styles from "./FinalBecomePartners.module.css";
import FinalBecomePartnersBG from "./images/FinalBecomePartners.png";

export const FinalBecomePartnersBlock: FC = () => {
  const [height, setHEight] = useState(700);

  const textContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleResize() {
      setHEight(textContainer.current?.clientHeight || 0);
    }

    window?.addEventListener("resize", handleResize);
    handleResize();

    return () => window?.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="relative w-full m-auto">
      <div
        className="max-w-[1980px] m-auto bg-no-repeat bg-center pb-[164px] pt-[96px]"
        style={{
          opacity: "50%",
          backgroundSize: "cover",
          backgroundImage: `url(${FinalBecomePartnersBG.src})`,
          height: height + "px",
        }}
      />
      <div
        ref={textContainer}
        className="w-full max-w-[1980px] m-auto max-sPhone:py-[68px] sPhone:pb-[56px] bPhone:pb-[200px] sTablet:pb-[164px] pt-[64px] absolute top-0 translate-x-[-50%] left-[50%]"
      >
        <div className="w-full max-w-[1280px] mx-auto max-bPhone:px-3 bPhone:px-[18px] sTablet:px-6 sLaptop:px-7">
          <div
            className={cn(
              "flex flex-col items-center w-full h-full",
              styles.svgContainer
            )}
          >
            <BigLogoIcon />
            <h2 className="mt-6 sPhone:mt-[36px] bPhone:mt-[100px] text-xl sPhone:text-2xl bPhone:text-3xl sTablet:text-5xl font-extrabold w-full text-center">
              Станьте частью нашей команды
            </h2>
            <p className="max-w-[520px] mt-6 sTablet:mt-8 text-center text-sm bPhone:text-base">
              Присоединяйтесь к нашей команде и приглашайте друзей, близких и
              родных! Вместе мы создаем успешный бизнес, где каждый найдет свой
              путь к успеху.
            </p>
            <div className="flex mt-6 sTablet:mt-8">
              <LinkButton
                className="mr-4"
                // href={LINKS.BECOME_PARTNER}
                href={"https://lk.lacore.one/login"}
              >
                Присоединиться
              </LinkButton>
              <Button variant={"outline"}>Поделиться</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
