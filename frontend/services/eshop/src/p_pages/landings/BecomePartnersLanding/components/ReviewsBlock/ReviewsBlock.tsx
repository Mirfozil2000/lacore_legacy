import { FC } from "react";

import { reviews } from "./const";
import { Reviews } from "./Review/Reviews";

export const ReviewsBlock: FC = () => (
  <>
    <h2 className="text-xl sPhone:text-2xl bPhone:text-3xl sTablet:text-5xl font-extrabold">
      Что говорят партнеры
    </h2>
    <Reviews reviews={reviews} />
  </>
);
