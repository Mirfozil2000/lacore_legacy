import { FC, ReactNode } from "react";

import { LogoIcon } from "@lacore/components";
import Link from "next/link";

import { aboutCompany, forCustomers, support } from "../../consts";

const FooterElem: FC<{
  children: ReactNode;
  link: string;
  target?: "_blank";
}> = ({ children, link, target }) => (
  <Link href={link} target={target}>
    <p className="text-sm font-medium mb-1 hover:text-tertiary cursor-pointer">
      {children}
    </p>
  </Link>
);

const year = new Date().getFullYear();

export const FooterContentDesktop: FC = () => (
  <div className="hidden sTablet:flex justify-between w-full bTablet:px-[124px] pt-[20px]">
    <div>
      <h5 className="mb-4 font-medium">Покупателям</h5>
      {forCustomers.map(({ title, link, target }) => (
        <FooterElem key={title} link={link} target={target}>
          {title}
        </FooterElem>
      ))}
    </div>
    <div>
      <h5 className="mb-4 font-medium">О компании</h5>
      {aboutCompany.map(({ title, link, target }) => (
        <FooterElem key={title} link={link} target={target}>
          {title}
        </FooterElem>
      ))}
    </div>
    <div>
      <h5 className="mb-4 font-medium">Поддержка</h5>
      {support.map(({ title, link, target }) => (
        <FooterElem key={title} link={link} target={target}>
          {title}
        </FooterElem>
      ))}
    </div>
    <div className="flex flex-col items-start pt-6 sTablet:pt-0 sTablet:items-center">
      <LogoIcon />
      <p className="text-[12px] font-medium text-[#736B68] leading-[20px] mb-1 mt-4">
        Copyright © {year} La’core
      </p>
      <Link href={"/info/oferta"} target="_blank">
        <p className="text-[12px] font-medium text-[#736B68] leading-[20px] mb-1">
          Пользовательское соглашение
        </p>
      </Link>
    </div>
  </div>
);
