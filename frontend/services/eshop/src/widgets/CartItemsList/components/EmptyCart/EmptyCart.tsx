import { FC } from "react";

import { AccountIcons } from "@lacore/components";

import { LINKS } from "@/entities/routing";
import { AuthorizeButton, LinkButton } from "@/shared/components";

export const EmptyCart: FC<{ isAuth?: boolean }> = ({ isAuth }) => (
  <div className="w-full flex gap-[24px] max-sTablet:flex-col">
    <div className=" w-auto flex flex-col gap-[24px] ">
      <div className="flex flex-col gap-[12px]">
        <h2 className="text-[30px] font-semibold max-sTablet:text-[24px] max-bPhone:text-[20px] max-sPhone:text-[18px]">
          В корзине ничего нет
        </h2>
        <p className="text-[16px]">
          {isAuth
            ? "Ваша корзина пока пуста. Для добавления товаров воспользуйтесь каталогом или быстрым заказом"
            : "Ваша корзина пока пуста. Чтобы начать добавлять товары, авторизуйтесь"}
        </p>
      </div>
      <div className="flex gap-[12px]">
        <LinkButton href={LINKS.CATALOG}>Перейти в каталог</LinkButton>
        {/* <Button variant={"outline"}>Перейти в избранное</Button> */}
        {!isAuth && (
          <AuthorizeButton variant={"outline"} className="gap-[8px]">
            <AccountIcons />
            Войти
          </AuthorizeButton>
        )}
      </div>
    </div>
  </div>
);
