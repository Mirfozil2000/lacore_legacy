import { FC } from "react";

import { config } from "@/entities/config";
import { CartItemsList, PersonalGoal } from "@/widgets";

export const CartStep: FC = () => {
  const isAuth = config.isAuth;

  return (
    <div>
      <CartItemsList />
      {isAuth && <PersonalGoal image="cart-page" />}
    </div>
  );
};
