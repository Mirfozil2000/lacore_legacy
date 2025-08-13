import { FC, ReactNode } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  LogoIcon,
} from "@lacore/components";
import Link from "next/link";

import { aboutCompany, forCustomers, support } from "../../consts";

const FooterElem: FC<{
  children: ReactNode;
  link: string;
  target?: "_blank";
}> = ({ children, link, target }) => (
  <Link href={link} target={target}>
    <p className="text-sm font-medium mb-1">{children}</p>
  </Link>
);

const year = new Date().getFullYear();

export const FooterContentMobile: FC = () => (
  <div className="max-sTablet:flex sTablet:hidden justify-between max-sTablet:flex-col max-sTablet:justify-start w-full bTablet:px-[124px] pt-[20px]">
    <div>
      <Accordion type="single" collapsible>
        <AccordionItem value="Цена">
          <AccordionTrigger>Покупателям</AccordionTrigger>
          <AccordionContent>
            {forCustomers.map(({ title, link }) => (
              <FooterElem key={title} link={link}>
                {title}
              </FooterElem>
            ))}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="О компании">
          <AccordionTrigger>О компании</AccordionTrigger>
          <AccordionContent>
            {aboutCompany.map(({ title, link }) => (
              <FooterElem key={title} link={link}>
                {title}
              </FooterElem>
            ))}
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="Поддержка">
          <AccordionTrigger>Поддержка</AccordionTrigger>
          <AccordionContent>
            {support.map(({ title, link }) => (
              <FooterElem key={title} link={link}>
                {title}
              </FooterElem>
            ))}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
    <div className="flex flex-col items-start pt-6 sTablet:pt-0 sTablet:items-center">
      <LogoIcon />
      <p className="text-[12px] font-medium text-[#736B68] leading-[20px] mb-1 mt-4">
        Copyright © {year} La’core
      </p>
      <p className="text-[12px] font-medium text-[#736B68] leading-[20px] mb-1">
        Пользовательское соглашение
      </p>
    </div>
  </div>
);
