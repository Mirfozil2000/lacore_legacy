import { FC } from "react";

import { CardFormDesktop } from "./CardForm.desktop";
import { CardFormMobile } from "./CardForm.mobile";

interface CardFormProps {}

export const CardForm: FC<CardFormProps> = () => (
  <>
    <h2 className="tracking-tighter font-semibold text-lg  sPhone:text-xl bPhone:text-2xl sTablet:text-3xl">
      Введите данные карты
    </h2>
    <CardFormDesktop />
    <CardFormMobile />
  </>
);
