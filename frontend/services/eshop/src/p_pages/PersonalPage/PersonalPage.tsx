import { FC } from "react";

import {
  BigAccountIcon,
  BigShopBagIcon,
  LockIcon,
  WalletIcon,
} from "@lacore/components";

import { BreadCrumbs } from "@/features";
import { BlockLayout } from "@/layouts";
import { PageTitle, PersonalMenu } from "@/shared/components";

const personalMenuInfo = [
  {
    title: "Кошелек",
    description: "Текущий баланс, история пополнений и списаний",
    button: "Перейти",
    icon: <WalletIcon />,
    link: "/personal/wallet",
  },
  {
    title: "Заказы",
    description: "Текущие заказы, история заказов",
    button: "Перейти",
    icon: <BigShopBagIcon />,
    link: "/personal/orders",
  },
  {
    title: "Персональная информация",
    description: "Персональная информация, активность",
    button: "Перейти",
    icon: <BigAccountIcon />,
    link: "/personal/profile",
  },
  {
    title: "Безопасность",
    description: "Настройка конфиденциальности",
    button: "Перейти",
    icon: <LockIcon />,
    link: "/",
  },
];

export const PersonalPage: FC = () => (
  <>
    <BlockLayout bg="secondary" padding="breadCrumbs">
      <BreadCrumbs />
      <PageTitle className="mt-[32px] sPhone:mt-[40px] bPhone:mt-[32px] sTablet:mt-[36px] bTablet:mt-[36px]" />
    </BlockLayout>
    <BlockLayout bg="secondary" padding="catalog">
      <div className="h-full w-full bg-white rounded-[28px] p-[12px] bbbPhone:p-[24px] max-bTablet:flex flex-col bTablet:grid bTablet:grid-cols-2 gap-[24px] ">
        {personalMenuInfo.map((elem, index) => (
          <PersonalMenu
            link={elem.link}
            key={index}
            description={elem.description}
            title={elem.title}
            icon={elem.icon}
          />
        ))}
      </div>
    </BlockLayout>
  </>
);
