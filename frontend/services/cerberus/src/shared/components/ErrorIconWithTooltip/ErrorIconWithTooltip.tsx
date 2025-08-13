import { FC } from "react";

import {
    ErrorIcon,
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@lacore/components";

export const ErrorIconWithTooltip: FC<{ content?: string, className?: string }> = ({ content, className }) =>
    content ? (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger type="button" className={className}>
                    <span className="cursor-pointer">
                        <TooltipContent>{content}</TooltipContent>
                        <ErrorIcon />
                    </span>
                </TooltipTrigger>
            </Tooltip>
        </TooltipProvider>
    ) : (
        <></>
    );
