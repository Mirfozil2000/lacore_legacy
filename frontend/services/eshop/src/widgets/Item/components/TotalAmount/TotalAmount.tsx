import { FC } from "react";

export const TotalAmount: FC<{
  price: string;
  currency: string;
  points: string;
}> = ({ price, currency, points }) => (
  <div className="flex max-sPhone:flex-col items-start sPhone:flex-row sPhone:items-end mb-6">
    <p className="max-mPhone:text-lg mPhone:text-xl bPhone:text-lg mbTablet:text-xl bTablet:text-2xl font-semibold text-[#372D28] mr-3 mPhone:mr-8 bPhone:mr-3 mbTablet:mr-8">
      Итоговая сумма:
    </p>
    <span className="flex items-end">
      <p className="max-mPhone:text-base mPhone:text-lg bPhone:text-base mbTablet:text-lg bTablet:text-xl font-semibold text-[#604C43] mr-[6px] mPhone:mr-4 bPhone:mr-[6px] mbTablet:mr-4">
        {price} {currency}
      </p>
      <p className="max-mPhone:text-sm bTablet:text-lg font-semibold text-[#736B68]">
        +{points} ББ
      </p>
    </span>
  </div>
);
