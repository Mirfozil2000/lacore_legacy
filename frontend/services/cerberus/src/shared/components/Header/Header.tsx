import { FC } from "react";

import Image from "next/image";

import LacoreLogo from "@/shared/images/LacoreLogo.png";
export const Header: FC = () => (
  <header className="mt-[28px] mb-[68px]">
    <div className=" flex items-center justify-center">
      <Image
        src={LacoreLogo.src}
        width={141}
        height={48}
        quality={100}
        alt="Lacore"
      />
    </div>
  </header>
);
