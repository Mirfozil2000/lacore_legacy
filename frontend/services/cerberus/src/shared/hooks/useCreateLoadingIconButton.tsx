import { useMemo } from "react";

import { LoaderIcon } from "@lacore/components";

import { cn } from "../utils";

export const useCreateLoadingIconButton = (
    pending: boolean,
    buttonStyles: string = ""
) => {
    const errorButton = useMemo(
        () =>
            pending && (
                <span className={cn("p-0 h-[16px] w-[16px]", buttonStyles)}>
                    <LoaderIcon />
                </span>
            ),
        [pending, buttonStyles]
    );
    return errorButton;
};
