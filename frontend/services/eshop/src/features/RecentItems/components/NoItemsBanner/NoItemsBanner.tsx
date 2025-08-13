import { FC } from "react";

import { BigInfoIcon } from "./BigInfoIcon";

export const NoItemsBanner: FC = () => (
  <div className="flex justify-center items-center w-full h-[424px]">
    <div className="w-full max-w-[602px] flex flex-col items-center">
      <BigInfoIcon />
      <p className="text-center mt-6 font-semibold text-xl">
        Список просмотренных товаров пока пуст
      </p>
      <p className="text-center mt-3">
        Здесь отображаются ваши последние просмотренные товары. На данный момент
        список пуст. Не беспокойтесь, просто продолжайте исследовать наш
        ассортимент, и новые товары автоматически появятся здесь!
      </p>
    </div>
  </div>
);
