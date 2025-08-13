"use client";

import { FC, useEffect, useMemo } from "react";

import { useUnit } from "effector-react";
import Image from "next/image";

import { getItemImageUrl, getItemPageUrl, $itemsMap } from "@/entities/items";
import { LINKS } from "@/entities/routing";
import {
  $mainPageItemsCodes,
  getMainPageItems,
} from "@/features/MainPageItems/store";
import { LinkButton } from "@/shared/components";
import { ItemsCarouselSliderCard } from "@/shared/components/ItemsCarouselSliderCard";
import { cn } from "@/shared/utils";

import styles from "./CarouselBlock.module.css";

const FaceImage = "/mainPage/faceImg.png";
const HandImage = "/mainPage/handsImg.png";
const bgImg = "/mainPage/Background Image.png";

export const CarouselBlock: FC = () => {
  const [{ carouselItems }, itemsMap] = useUnit([
    $mainPageItemsCodes,
    $itemsMap,
  ]);
  const slides = useMemo(
    () =>
      carouselItems.map((itemCode) => ({
        itemImage: getItemImageUrl(itemCode, "small"),
        bgImage: bgImg,
        title: itemsMap[itemCode].name,
        description: itemsMap[itemCode]?.details?.description || "",
        url: getItemPageUrl(itemsMap[itemCode]),
      })),
    [carouselItems, itemsMap]
  );

  const order = useMemo(() => slides.map(({ url }) => url), [slides]);

  const isLoading = useMemo(() => !carouselItems.length, [carouselItems]);

  useEffect(() => {
    getMainPageItems();
  }, []);

  return (
    <div className="flex flex-rowitems-stretch ">
      <div
        className={cn(
          "relative  min-h-[696px] bTablet:min-h-[648px]",
          "sLaptop:min-w-[704px] sLaptop:w-[704px] sLaptop:max-w-[704px] sLaptop:mr-6 ",
          "sTablet:min-w-[57.6%] sTablet:w-[57.6%] sTablet:max-w-[57.6%] sTablet:mr-6",
          "max-sTablet:hidden"
        )}
      >
        <div className={styles.firstImageContainer}>
          <Image
            className={styles.firstImage}
            src={HandImage}
            alt="HandImage"
            width={340}
            height={340}
            quality={100}
          />
        </div>
        <Image
          className={styles.secondImage}
          src={FaceImage}
          alt="FaceImage"
          width={340}
          height={394}
          quality={100}
        />
        <div className={styles.textContainer}>
          <p className="text-5xl font-extrabold leading-[56px] mt-6 mb-3">
            Красота,
            <br />
            доступная каждому
          </p>
          <p className="text-base leading-[24px] mb-6">
            LA’CORE - это косметика премиум-класса, производимая в Корее. На
            рынке уже более 8 лет, мы с гордостью сотрудничаем с широкой сетью
            дистрибьютеров и имеем множество постоянных клиентов. Наши продукты
            получили признание как на местном, так и на мировом уровне.
          </p>
          <LinkButton href={LINKS.BECOME_PARTNER}>Подробнее о нас</LinkButton>
        </div>
      </div>
      <ItemsCarouselSliderCard
        order={order}
        slides={slides}
        isLoading={isLoading}
      />
    </div>
  );
};
