import { FC } from "react";

export const PriceAndBonusPointsBlock: FC<{
  price: string;
  currency: string;
  points: number;
}> = ({ price, currency, points }) => (
  <>
    <p className="mt-6 mb-3 text-2xl mPhone:text-3xl bPhone:text-2xl font-semibold mbTablet:text-3xl sLaptop:text-5xl sLaptop:font-extrabold text-[#372D28]">
      {price} {currency}
    </p>
    <p className="flex max-mPhone:gap-6 gap-[32px] mb-6">
      <span className="max-mPhone:text-sm mPhone:text-base bPhone:text-sm mbTablet:text-lg sLaptop:text-xl font-semibold text-[#736B68]">
        Бонусных баллов:
      </span>
      <span className="max-mPhone:text-sm mPhone:text-base bPhone:text-sm mbTablet:text-lg sLaptop:text-xl font-semibold text-[#736B68]">
        +{points} ББ
      </span>
    </p>
  </>
);
