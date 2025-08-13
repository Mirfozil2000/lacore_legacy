import { FC, ReactNode } from "react";

import {
    ButtonlikeLink,
    ShoppingBagIcon,
} from "@lacore/components";

import { config } from "@/entities/config";

const IconWrapper: FC<{ children: ReactNode }> = ({ children }) => (
    <div className="inline-flex items-center justify-center bg-primary border-[2px] border-primary rounded-full text-[#372D28] h-10 w-10 mr-4">
        {children}
    </div>
);

export function ServicesPage() {
    return (
        <div className="flex flex-col space-y-1.5 mb-4">
            <div className="flex flex-col items-center gap-y-2 mb-4">
                <h2 className="font-semibold text-xl">Список сервисов</h2>
                <p className="text-sm text-center">Все сервисы в одном месте</p>
            </div>
            <div className="flex flex-col mb-4">
                <ButtonlikeLink
                    href={ config.urls.eshop.front }
                    className="bg-transparent mb-2"
                >
                    <div className="flex items-center">
                        <IconWrapper>
                            <ShoppingBagIcon />
                        </IconWrapper>
                        <p className="font-medium text-base">
                            Интернет-магазин
                        </p>
                    </div>
                </ButtonlikeLink>
            </div>
        </div>
    );
}
