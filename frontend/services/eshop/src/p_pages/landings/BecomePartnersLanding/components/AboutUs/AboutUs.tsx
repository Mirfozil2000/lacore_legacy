"use client";

import { FC, useEffect, useRef, useState } from "react";

import { BigLogoIcon } from "@lacore/components";

import AboutUsMax from "./images/AboutUsMax.png";

const numbers = [
  { number: "8", title: "ЛЕТ НА РЫНКЕ" },
  { number: "500+", title: "ДОВОЛЬНЫХ ПАРТНЕРОВ" },
  { number: "10+", title: "НАГРАД И ПРЕМИЙ" },
];

export const AboutUs: FC = () => {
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
    <div className="w-full m-auto" id="about_block">
      <h2 className="text-xl mPhone:text-2xl bPhone:text-3xl sTablet:text-5xl font-extrabold mb-6 sPhone:mb-9 sTablet:mb-[52px]">
        О нас
      </h2>

      <div
        className="w-full flex flex-col justify-center relative rounded-[28px]"
        style={{
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundImage: `url(${AboutUsMax.src})`,
          height,
        }}
      >
        <div className="bg-white opacity-50 w-full h-full" />
        <div
          ref={content}
          className="absolute flex w-full flex-col items-center py-[40px] sPhone:py-[52px]"
        >
          <div className="max-w-[476px] flex flex-col items-center mb-6 sPhone:mb-[36px] sTablet:mb-[52px]">
            <div className="mb-6 [&>svg]:w-[236px] [&>svg]:h-[80px] bPhone:[&>svg]:w-[292px] bPhone:[&>svg]:h-[100px]">
              <BigLogoIcon />
            </div>
            <p
              className="text-center font-normal text-sm bPhone:text-base px-5"
              style={{ lineHeight: "24px" }}
            >
              — это качественная корейская косметика, производимая в
              Узбекистане. Более 8 лет на рынке. Большая команда дистрибьютеров
              и постоянных клиентов. Участие в международных выставках и
              форумах. 95% положительных отзывов клиентов. Более 10 наград и
              премий за инновации. Присоединяйтесь к LaCore и создавайте яркое
              будущее!
            </p>
          </div>
          <div className="sPhone:flex w-full [&>div]:border-[#FFAA89] last:[&>div]:border-transparent">
            {numbers.map(({ number, title }, id) => (
              <div
                key={id}
                className="w-full sPhone:w-2/6 py-3 sPhone:py-1 bPhone:py-4 max-sPhone:border-b-2 sPhone:border-r-2"
              >
                <h1
                  style={{ lineHeight: "56px" }}
                  className="font-semibold bPhone:font-extrabold text-3xl bPhone:text-5xl text-center pb-1"
                >
                  {number}
                </h1>
                <p
                  style={{ lineHeight: "28px" }}
                  className="text-sm bPhone:text-xl font-semibold text-center"
                >
                  {title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
