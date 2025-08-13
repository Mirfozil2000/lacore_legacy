'use client';

import { FC } from "react";

import { ChevronRight } from "@lacore/components";

import { config } from "@/entities/config";
import { LINKS } from "@/entities/routing";
import {
  BlockTitle,
  LinkButton,
  ChangingImagesByMedia,
  ImageTextBanner,
} from "@/shared/components";
import { PersonalGoal, ProffitableOffer } from "@/widgets";

const images = {
  sPhone: "/proffitableBlock/ProffitOfferImg.png",
  bPhone: "/proffitableBlock/ProffitOfferImgBphone.png",
  sTablet: "/proffitableBlock/ProffitOfferImgBTablet.png",
  bTablet: "/proffitableBlock/ProffitOfferImgSPhone.png",
  desktop: "/proffitableBlock/ProffitOfferImgSTablet.png",
};

export const ProffitableBlock: FC = () => {
  const isAuth = config.isAuth;

  return (
    <>
      <BlockTitle title="Выгодные предложения">
        <LinkButton
          href={LINKS.CATALOG}
          variant={"outline"}
          className="hidden sTablet:flex"
          rightIcon={<ChevronRight />}
        >
          Показать все
        </LinkButton>
      </BlockTitle>

      {isAuth ? (
        <PersonalGoal image="main-page" />
      ) : (
        <ImageTextBanner
          title="Cолнечный бриз"
          description="Скидка 20% на все средства для защиты от солнца и увлажнения кожи во время летнего сезона"
        >
          <ChangingImagesByMedia images={images} />
        </ImageTextBanner>
      )}

      <ProffitableOffer />

      <div className="hidden max-sTablet:flex mt-6 w-full justify-center">
        <LinkButton
          href={LINKS.CATALOG}
          variant={"outline"}
          rightIcon={<ChevronRight />}
        >
          Показать все
        </LinkButton>
      </div>
    </>
  );
};
