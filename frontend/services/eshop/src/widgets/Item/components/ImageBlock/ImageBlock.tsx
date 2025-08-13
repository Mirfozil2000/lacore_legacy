import { FC } from "react";

import Image from "next/image";

export const ImageBlock: FC<{ image: string }> = ({ image }) => (
  <div className="p-3 mPhone:py-6 mPhone:px-[18px] bPhone:p-[12px] mbTablet:p-6 max-sTablet:w-full w-3/6">
    <div className="p-[28px] mPhone:p-[38px] bPhone:p-[28px] mbTablet:p-[38px] sLaptop:p-[76px] w-full bg-[#FFFAF8] rounded-[28px] sticky top-[88px]">
      <div className="w-full h-full flex justify-center ">
        <Image src={image} alt={image} width={400} height={400} quality={100} />
      </div>
    </div>
  </div>
);
