import { FC } from "react";

import { ReviewDesktop } from "./Reviews.desktop";
import { ReviewMobile } from "./Reviews.mobile";
import { ReviewTablet } from "./Reviews.tablet";

export const Reviews: FC<{
  reviews: Array<{ title: string; image: string }>;
}> = ({ reviews }) => (
  <>
    <ReviewDesktop reviews={reviews} />
    <ReviewTablet reviews={reviews} />
    <ReviewMobile reviews={reviews} />
  </>
);
