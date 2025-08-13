"use client";

import { FC } from "react";

// import { LINKS } from "@/entities/routing";
import { LinkButton } from "@/shared/components";
import { IsWindowBiggerThan } from "@/shared/helpers/IsWindowBiggerThan";

import BecomePartnersBG from "./images/BecomePartnersBG.png";
import BecomePartnersBG_small from "./images/BecomePartnersBG_small.png";
import { Perks } from "./Perks/Perks";

export const BecomePartnersBlock: FC = () => {
  const [isTablet] = IsWindowBiggerThan(1280);

  return (
    <div className="w-full m-auto">
      <div
        className="max-w-[1980px] m-auto bg-no-repeat max-bPhone:bg-[center_right_20%] bg-right sLaptop:bg-center sLaptop:bg-fullHeight py-[100px] mPhone:pb-[40px] mPhone:pt-[152px] bPhone:pb-[120px] bPhone:pt-[116px] sTablet:pb-[112px]  sTablet:pt-[140px] sLaptop:pb-[132px] sLaptop:pt-[200px]"
        style={{
          backgroundSize: "cover",
          backgroundImage: `url(${
            isTablet ? BecomePartnersBG.src : BecomePartnersBG_small.src
          })`,
        }}
      >
        <div className="max-w-[1280px] mx-auto max-bPhone:px-3 bPhone:px-[18px] sTablet:px-6 sLaptop:px-7">
          <h2 className="text-xl mPhone:text-2xl bPhone:text-3xl sTablet:text-5xl font-extrabold max-w-[200px] mPhone:max-w-[270px] bPhone:max-w-[400px] sTablet:max-w-[676px] pTablet:max-w-full">
            Станьте частью нашей команды
          </h2>
          <p className="max-mPhone:hidden mPhone:block text-sm bPhone:text-base pt-3 bPhone:pt-6 max-w-[248px] bPhone:max-w-[340px] sTablet:max-w-[500px] bTablet:max-w-[676px]">
            Откройте дверь в мир возможностей вместе с нами. Присоединяйтесь к
            нашей команде и обретите не только работу, но и путь к росту,
            вдохновению и успеху
          </p>
          <p className="max-mPhone:block mPhone:hidden text-xs font-medium max-w-[216px] pt-3">
            Откройте дверь в мир возможностей.
          </p>
          <div className="max-w-[676px]">
            <LinkButton
              // href={LINKS.BECOME_PARTNER}
              href={'https://lk.lacore.one/login'}
              className="my-6 bPhone:my-8"
            >
              Стать партнером
            </LinkButton>
            <Perks className="max-sTablet:hidden sTablet:flex" />
          </div>
        </div>
      </div>
      <div className="max-mbPhone:p-6 mbPhone:px-[14px] py-6 max-mbPhone:block sTablet:hidden ">
        <Perks className="max-bbPhone:block sTablet:hidden max-sTablet:flex" />
      </div>
    </div>
  );
};
