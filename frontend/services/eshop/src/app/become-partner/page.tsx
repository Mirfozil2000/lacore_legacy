import { NextPage } from "next";
import type { Metadata } from "next";

import { BecomePartnersLanding } from "@/p_pages/landings";

export const metadata: Metadata = {
  title: "Компания Lacore | Работай с нами!",
  description: "Построй успешный бизнес вместе с компанией Lacore!",

  openGraph: {
    title: "Компания Lacore | Работай с нами!",
    description: "Построй успешный бизнес вместе с компанией Lacore!",
  },
};

const LandingPage: NextPage = () => <BecomePartnersLanding />;

export default LandingPage;
