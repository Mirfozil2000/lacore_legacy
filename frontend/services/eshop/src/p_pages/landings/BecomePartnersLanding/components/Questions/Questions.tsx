"use client";

import { FC, useMemo } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@lacore/components";
import Link from "next/link";
import { FaTelegram } from "react-icons/fa6";

import { IsWindowBiggerThan } from "@/shared/helpers/IsWindowBiggerThan";

import PhoneBPhone from "./images/PhoneBPhone.png";
import PhoneBTablet from "./images/PhoneBTablet.png";
import PhoneMax from "./images/PhoneMax.png";
import PhoneSPhone from "./images/PhoneSPhone.png";
import PhoneSTablet from "./images/PhoneSTablet.png";

export const Questions: FC = () => {
  const socials = [{ icon: FaTelegram, link: "https://t.me/lacorerus" }];
  const [_, windowWidth] = IsWindowBiggerThan(360);
  const PhoneImage = useMemo(() => {
    if (windowWidth <= 360) {
      return PhoneSPhone.src;
    } else if (windowWidth > 360 && windowWidth <= 768) {
      return PhoneBPhone.src;
    } else if (windowWidth > 480 && windowWidth <= 768) {
      return PhoneBTablet.src;
    } else if (windowWidth > 768 && windowWidth <= 1024) {
      return PhoneSTablet.src;
    } else {
      return PhoneMax.src;
    }
  }, [windowWidth]);
  return (
    <div className="w-full m-auto">
      <h2
        className="text-xl mPhone:text-2xl bPhone:text-3xl sTablet:text-5xl font-extrabold mb-6 sPhone:mb-9 sTablet:mb-[52px]"
        id="contacts_block"
      >
        Часто задаваемые вопросы
      </h2>
      <div className="flex gap-[24px] max-bTablet:flex-col">
        <div className="w-full">
          <Accordion type="single" collapsible>
            <AccordionItem value="Цена">
              <AccordionTrigger className="text-[18px]  font-semibold bPhone:text-[20px]">
                Где производится косметика LA’CORE?
              </AccordionTrigger>
              <AccordionContent>
                Компания LA’CORE имеет несколько заводов в Южной Корее и
                Узбекистане, и собственную лабораторию в Южной Корее. Также мы
                сотрудничаем с ТОП 10 косметический лабораторий в Южной Корее,
                чтобы обеспечить самое высокое качество и эффективность нашей
                продукции для наших покупателей.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="Цена2">
              <AccordionTrigger className="text-[18px]  font-semibold bPhone:text-[20px]">
                Сколько стоит регистрация?
              </AccordionTrigger>
              <AccordionContent>
                Регистрация в качестве консультанта абсолютно бесплатная. Для
                регистрации необходимо заполнить форму на сайте и вам придет
                логин и пароль от личного кабинета.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="Цена3">
              <AccordionTrigger className="text-[18px]  font-semibold bPhone:text-[20px]">
                Какую скидку дает регистрация?
              </AccordionTrigger>
              <AccordionContent>
                {" "}
                При регистрации в компании LA’CORE вы получаете скидку от 14% на
                всю продукции компании.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="Цена4">
              <AccordionTrigger className="text-[18px]  font-semibold bPhone:text-[20px]">
                Что нужно, чтобы поехать в Дубай от компании LA’CORE?
              </AccordionTrigger>
              <AccordionContent>
                Чтобы отправиться в поездку с Компанией, нужно открыть звание
                ТОП-менеджера и 7 месяцев из 8 продержать звание.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="Цена5">
              <AccordionTrigger className="text-[18px]  font-semibold bPhone:text-[20px]">
                Как стать ТОП-менеджером?
              </AccordionTrigger>
              <AccordionContent>
                Чтобы стать ТОП-менеджером, необходимо выполнить вместе с
                командой объем продаж 4000 баллов.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        <div className="w-full">
          <div
            className="w-full h-full flex flex-col rounded-[26px] relative "
            style={{
              backgroundSize: "cover",
              backgroundPosition: "right",
              backgroundImage: `url(${PhoneImage})`,
              height: "300px",
            }}
          >
            <div className="bg-white opacity-50 w-full h-full rounded-[26px]" />

            <div className="absolute ml-[24px] mt-[24px] pb-[56px] top-0 justify-between h-full flex flex-col">
              <h2 className="font-semibold text-[20px] sTablet:text-[24px] bTablet:text-[30px]">
                Остались вопросы? <br /> Наши Контакты
              </h2>
              <p className=" text-[14px] sTablet:text-[16px] font-semibold leading-7">
                Звоните по номеру: +79853400800
                <br />
                Адрес: город Москва, ул. Электродная, дом 10
                <br />
                <Link
                  href="/info/company-info"
                  target="_blank"
                  className="text-[14px] font-bold color-primary"
                >
                  Наши реквизиты
                </Link>
              </p>
              <div className="flex items-center gap-4">
                {socials.map(({ icon: Icon, link }) => (
                  <a
                    href={link}
                    key={link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
