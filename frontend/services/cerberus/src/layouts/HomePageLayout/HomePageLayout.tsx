import { FC, ReactNode } from "react";

import { Card } from "@lacore/components";

import { Navigation, Footer, Header } from "@/shared/components";

export const HomePageLayout: FC<{ children: ReactNode }> = ({ children }) => (
    <div className="w-full min-h-[100vh] flex flex-col items-center justify-between bg-secondary">
        <Header />
        <div>
            <Navigation />
            <Card className="w-[350px] h-[370px] p-[24px] flex flex-col">{children}</Card>
        </div>
        <Footer />
    </div>
);
