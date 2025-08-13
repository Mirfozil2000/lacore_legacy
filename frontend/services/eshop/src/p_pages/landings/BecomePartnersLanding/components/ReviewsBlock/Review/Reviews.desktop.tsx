import { FC } from "react";

import Image from "next/image";

export const ReviewDesktop: FC<{
  reviews: Array<{ title: string; image: string }>;
}> = ({ reviews }) => (
  <div className="mbTablet:flex hidden w-full gap-6 mt-[52px]">
    {reviews.map(({ title, image }) => (
      <div className="w-full p-4 flex flex-col justify-between" key={title}>
        <div>
          <div className="flex gap-3">
            <Image
              src={image}
              alt={image}
              width={84}
              height={84}
              quality={100}
              style={{
                minWidth: "84px",
                minHeight: "84px",
                maxWidth: "84px",
                maxHeight: "84px",
              }}
            />
            <p className="text-base sPhone:text-lg sLaptop:text-xl font-semibold">
              {title}
            </p>
          </div>
          <p className="text-sm bPhone:text-base mt-3 min-h-[144px]">
            Присоединившись к этой компании, я нашёл идеальное место для
            профессионального роста. Здесь я ощущаю поддержку и вдохновение
            каждый день.
          </p>
        </div>
        <p className="text-sm font-medium text-[#736B68]">Имя, должность</p>
      </div>
    ))}
  </div>
);
