"use client";

import React, { FC, useEffect, useRef, useState } from "react";

import { cn } from "@/shared/utils";

import BusinessBPhone from "./images/BusinessBPhone.png";
import BusinessMax from "./images/BusinessMax.png";
import BusinessSTablet from "./images/BusinessSTablet.png";
import EducationBPhone from "./images/EducationBPhone.png";
import EducationMax from "./images/EducationMax.png";
import EducationSTablet from "./images/EducationSTablet.png";
import TravelBPhone from "./images/TravelBPhone.png";
import TravelMax from "./images/TravelMax.png";
import TravelSTablet from "./images/TravelSTablet.png";

const blocks = [
  {
    number: "01",
    img: BusinessMax,
    sTabletImg: BusinessSTablet,
    bPhoneImg: BusinessBPhone,
    title: "Бизнес без ограничений",
    text: "Мы предлагаем вам уникальную возможность построить свой бизнес без границ и ограничений. Ваш потенциал — ваш выбор. Развивайтесь в своём темпе, достигайте новых вершин и при этом наслаждайтесь гибким графиком, который позволяет совмещать карьеру с другими важными аспектами жизни",
  },
  {
    number: "02",
    img: TravelMax,
    sTabletImg: TravelSTablet,
    bPhoneImg: TravelBPhone,
    title: "Путешествия и подарки",
    text: "Мы предлагаем вам уникальную возможность построить свой бизнес без границ и ограничений. Ваш потенциал — ваш выбор. Развивайтесь в своём темпе, достигайте новых вершин и при этом наслаждайтесь гибким графиком, который позволяет совмещать карьеру с другими важными аспектами жизни",
  },
  {
    number: "03",
    img: EducationMax,
    sTabletImg: EducationSTablet,
    bPhoneImg: EducationBPhone,
    title: "Поддержка и обучение",
    text: "Мы предлагаем вам уникальную возможность построить свой бизнес без границ и ограничений. Ваш потенциал — ваш выбор. Развивайтесь в своём темпе, достигайте новых вершин и при этом наслаждайтесь гибким графиком, который позволяет совмещать карьеру с другими важными аспектами жизни",
  },
];

export const WhyUs: FC = () => {
  const [height, setHeight] = useState(544);
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleResize() {
      setHeight(content.current?.clientHeight || 0);
    }
    window?.addEventListener("resize", handleResize);
    handleResize();
    return () => window?.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="w-full m-auto ">
      <h2 className="text-xl mPhone:text-2xl bPhone:text-3xl sTablet:text-5xl font-extrabold mb-6 sPhone:mb-9 sTablet:mb-[52px]">
        Почему мы
      </h2>
      <div className="flex flex-col gap-[24px]">
        {blocks.map((elem, index) => (
          <React.Fragment key={index}>
            <div
              className="w-full flex-col justify-center relative rounded-[28px] sTablet:flex max-sTablet:hidden"
              style={{
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundImage: `url(${elem.img.src})`,
                height,
              }}
            >
              <div
                className={cn(
                  " from-white via-[rgba(255, 255, 255, 0.507292)] to-transparent  rounded-[28px] w-full h-full",
                  elem.number === "02" ? "bg-gradient-to-l" : "bg-gradient-to-r"
                )}
              />
              <div
                ref={content}
                className={cn(
                  "absolute w-[500px] gap-6 pt-[36px] pl-[36px] pb-[188px]",
                  elem.number === "02" ? "right-0" : ""
                )}
              >
                <h1 className="font-extrabold text-[72px] text-[#FFAA89]">
                  {elem.number}
                </h1>

                <h2 className="font-semibold text-[20px] sTablet:text-[24px] bTablet:text-[30px] ">
                  {elem.title}
                </h2>
                <p className="font-normal text-[14px] sTablet:text-[16px]">
                  {elem.text}
                </p>
              </div>
            </div>

            <div
              className={cn(
                "gap-[24px] max-bPhone:gap-[8px]  max-bPhone:flex-col hidden max-sTablet:flex",
                elem.number === "02"
                  ? "bPhone:flex-row-reverse"
                  : "bPhone:flex-row"
              )}
            >
              <div
                className="bPhone:w-[50%] w-full  rounded-[28px] h-[300px] hidden bPhone:block"
                style={{
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundImage: `url(${elem.sTabletImg.src})`,
                }}
              />
              <div
                className="bPhone:w-[50%] w-full  rounded-[28px] h-[300px] hidden max-bPhone:block"
                style={{
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundImage: `url(${elem.bPhoneImg.src})`,
                }}
              />
              <div className="bPhone:w-[50%] w-full pb-[56px]">
                <div className="flex items-center sTablet:block gap-[24px]">
                  <h1 className="font-extrabold text-[72px] text-[#FFAA89]">
                    {elem.number}
                  </h1>

                  <h2 className="font-semibold text-[20px] sTablet:text-[24px] bTablet:text-[30px] ">
                    {elem.title}
                  </h2>
                </div>

                <p className="font-normal text-[14px] sTablet:text-[16px]">
                  {elem.text}
                </p>
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
