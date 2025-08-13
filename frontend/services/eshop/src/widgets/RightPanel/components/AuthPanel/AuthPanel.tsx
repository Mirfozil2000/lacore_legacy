import { FC } from "react";

import { AuthorizeButton } from "@/shared/components";

export const AuthPanel: FC = () => (
  <div className="sTablet:block bTablet:w-[392px] w-[328px]  rounded-[28px] hidden  mbTablet:w-[328px] mbTablet:max-w-[328px] mbTablet:min-w-[328px] max-mbTablet:w-full  bTablet:min-w-[392px]  bTablet:max-w-[392px]">
    <div className="bg-white p-[24px] flex flex-col gap-[24px] rounded-[28px]">
      <div className="">
        <h2 className="text-[30px] font-semibold max-sTablet:text-[24px] max-bPhone:text-[20px] max-sPhone:text-[18px]">
          Авторизируйтесь
        </h2>
        <p className="text-[16px]">
          Для оформления заказа необходимо войти в свой аккаунт
        </p>
      </div>
      <AuthorizeButton className="ml-auto">Авторизация/Регистрация</AuthorizeButton>
    </div>
  </div>
);
