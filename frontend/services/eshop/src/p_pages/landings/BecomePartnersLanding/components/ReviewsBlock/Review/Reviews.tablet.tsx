import { FC } from "react";

import Image from "next/image";

export const ReviewTablet: FC<{
  reviews: Array<{ title: string; image: string }>;
}> = ({ reviews }) => (
  <div className="hidden sTablet:block mbTablet:hidden w-full mt-[52px]">
    {reviews.map(({ title, image }) => (
      <div className="w-full p-4" key={title}>
        <div className="flex gap-3">
          <Image
            src={image}
            quality={100}
            alt={image}
            width={84}
            height={84}
            style={{
              minWidth: "84px",
              minHeight: "84px",
              maxWidth: "84px",
              maxHeight: "84px",
            }}
          />
          <div className="flex flex-col justify-between">
            <p className="text-base sPhone:text-lg sLaptop:text-xl font-semibold">
              {title}
            </p>
            <p className="text-sm font-medium text-[#736B68]">Имя, должность</p>
          </div>
        </div>
        <p className="text-sm bPhone:text-base mt-3">
          Присоединившись к этой компании, я нашёл идеальное место для
          профессионального роста. Здесь я ощущаю поддержку и вдохновение каждый
          день.
        </p>
      </div>
    ))}
  </div>
);
