import { FC } from "react";

import { BlockLayout } from "@/layouts";

import {
  AboutUs,
  BecomePartnersBlock,
  FinalBecomePartnersBlock,
  Questions,
  // ReviewsBlock,
  WhyUs,
} from "./components";
import { StepsBlock } from "./components/StepsBlock";

export const BecomePartnersLanding: FC = () => (
  <>
    <BecomePartnersBlock />
    <BlockLayout bg="secondary">
      <AboutUs />
    </BlockLayout>
    <BlockLayout bg="white">
      <StepsBlock />
    </BlockLayout>
    <BlockLayout bg="secondary">
      <WhyUs />
    </BlockLayout>
    {/* <BlockLayout bg="white">
      <ReviewsBlock />
    </BlockLayout> */}
    <BlockLayout bg="secondary">
      <Questions />
    </BlockLayout>
    <FinalBecomePartnersBlock />
  </>
);
