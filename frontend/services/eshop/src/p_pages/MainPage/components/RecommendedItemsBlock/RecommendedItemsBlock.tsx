import { FC } from "react";

import { ChevronRight } from "@lacore/components";

import { LINKS } from "@/entities/routing";
import {
  BlockTitle,
  LinkButton,
  ChangingImagesByMedia,
  ImageTextBanner,
} from "@/shared/components";
import { RecommendedList } from "@/widgets";

const giftImages = {
  sPhone: "/recommendedItemsBlock/GiftSPhone.png",
  bPhone: "/recommendedItemsBlock/GiftBPhone.png",
  sTablet: "/recommendedItemsBlock/GiftSTablet.png",
  bTablet: "/recommendedItemsBlock/GiftBTablet.png",
  desktop: "/recommendedItemsBlock/GiftMax.png",
};

const catalogImages = {
  sPhone: "/recommendedItemsBlock/PersonalCareSPhone.png",
  bPhone: "/recommendedItemsBlock/PersonalCareBPhone.png",
  sTablet: "/recommendedItemsBlock/PersonalCareSTablet.png",
  bTablet: "/recommendedItemsBlock/PersonalCareBTablet.png",
  desktop: "/recommendedItemsBlock/PersonalCareMax.png",
};

export const RecommendedItemsBlock: FC = () => (
  <>
    <BlockTitle title="Рекомендованные товары">
      <LinkButton
        href={LINKS.CATALOG}
        variant={"outline"}
        className="hidden sTablet:flex"
        rightIcon={<ChevronRight />}
      >
        Показать все
      </LinkButton>
    </BlockTitle>
    <div className="flex max-bPhone:flex-col gap-6 mb-6">
      <ImageTextBanner
        title="Регистрируйся и получай подарок"
        description="Зарегистрируйся сейчас и получи подарок"
        textPosition="bottom"
        textType="small"
      >
        <ChangingImagesByMedia images={giftImages} />
      </ImageTextBanner>

      <ImageTextBanner
        title="Персональная забота о вашей коже"
        description="Получите индивидуальную скидку на комплексный уход за кожей лица"
        textPosition="bottom"
        textType="small"
      >
        <ChangingImagesByMedia images={catalogImages} />
      </ImageTextBanner>
    </div>

    <RecommendedList />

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
