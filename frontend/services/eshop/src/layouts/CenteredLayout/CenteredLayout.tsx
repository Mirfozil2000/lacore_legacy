import { ReactNode, FC } from "react";

import { Footer, Header } from "@/widgets";

import { BlockLayout } from "../BlockLayout";

interface CentredLayoutProps {
  children: ReactNode;
}

export const CentredLayout: FC<CentredLayoutProps> = ({ children }) => (
  <main className="min-h-screen h-screen w-full bg-white">
    <Header />
    {children}
    <BlockLayout padding="MainPageCarouselBlock" bg="white">
      <Footer />
    </BlockLayout>
  </main>
);
