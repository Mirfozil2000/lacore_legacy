import { FC } from "react";

// import { LINKS } from "@/entities/routing";
import {
  BlockTitle,
  LinkButton,
  ChangingImagesByMedia,
} from "@/shared/components";

const images = {
  sPhone: "/dontMissImportant/DontMissImportantSPhone.png",
  bPhone: "/dontMissImportant/DontMissImportantBPhone.png",
  sTablet: "/dontMissImportant/DontMissImportantBPhone.png",
  bTablet: "/dontMissImportant/DontMissImportantBTablet.png",
  desktop: "/dontMissImportant/DontMissImportant.png",
};

export const DontMissBlock: FC = () => (
  <>
    <BlockTitle title="Не пропускай ничего важного" />
    <div className="sTablet:border-l-2 border-[#FFAA89] flex sTablet:flex-row flex-col-reverse items-center gap-6 ">
      <div className="sTablet:ml-[24px] sTablet:min-w-1/2 sTablet:w-1/2">
        <h2 className="mb-3 text-xl font-semibold">Присоединяйтесь</h2>
        <p className="mb-3 sPhone:mb-6">
          Регистрируйтесь сегодня и начните свой путь к успеху вместе с нами. Мы
          предлагаем вам уникальную бонусную систему, которая откроет перед вами
          мир новых возможностей.
        </p>
        <LinkButton
          className="w-[139px]"
          // href={LINKS.BECOME_PARTNER}
          href={"https://lk.lacore.one/login"}
        >
          Присоединиться
        </LinkButton>
      </div>
      <div className="sTablet: min-w-1/2 sTablet:w-1/2">
        <ChangingImagesByMedia
          className={"max-sLaptop:w-full"}
          images={images}
          width={600}
          height={400}
        />
      </div>
    </div>
  </>
);
