import { FC } from "react";

import { Button } from "@lacore/components";
import Link from "next/link";

import { LINKS } from "@/entities/routing";

interface PageProps {}

export const PasswordReset: FC<PageProps> = () => (
    <form className="h-full">
        <div className="flex flex-col justify-between h-full">
            <div className="flex flex-col space-y-1.5 mb-4">
                <div className="flex flex-col items-center gap-y-2 mb-4">
                    <h2 className="font-semibold text-xl">
                        Восстановить доступ
                    </h2>

                    <p className="text-sm text-center">
                        Обратитесь в администрацию
                    </p>
                </div>
            </div>
            <div className="flex justify-between items-center">
                <Button className="flex items-center" variant="outline">
                    <Link href={LINKS.LOGIN}>Назад</Link>
                </Button>
            </div>
        </div>
    </form>
);
