import { FC } from "react";
import React from "react";

import { IconWrapper } from "../IconWrapper";

export const KyrIcon: FC<{
    width?: string;
    height?: string;
    className?: string;
}> = ({ width = "20", height = "14", className = "" }) => (
    <IconWrapper className={className}>
        <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <rect width="20" height="14" rx="2" fill="white" />
            <mask
                id="mask0_562_178"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="20"
                height="14"
            >
                <rect width="20" height="14" rx="2" fill="white" />
            </mask>
            <g mask="url(#mask0_562_178)">
                <rect width="20" height="14" fill="#F22A46" />
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M10.0001 9.33366C11.3151 9.33366 12.381 8.28899 12.381 7.00033C12.381 5.71166 11.3151 4.66699 10.0001 4.66699C8.68513 4.66699 7.61914 5.71166 7.61914 7.00033C7.61914 8.28899 8.68513 9.33366 10.0001 9.33366Z"
                    fill="#FFF04D"
                />
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M8.83423 12.0044L9.99981 10.2993L11.1654 12.0044L11.4606 9.97252L13.2657 11.0131L12.6321 9.05697L14.7192 9.22702L13.2823 7.73396L15.2379 6.99975L13.2823 6.26553L14.7192 4.77248L12.6321 4.94252L13.2657 2.98635L11.4606 4.02697L11.1654 1.99512L9.99981 3.70022L8.83423 1.99512L8.53899 4.02697L6.73392 2.98635L7.36749 4.94252L5.28045 4.77248L6.71736 6.26553L4.76172 6.99975L6.71736 7.73396L5.28045 9.22702L7.36749 9.05697L6.73392 11.0131L8.53899 9.97252L8.83423 12.0044ZM13.3331 6.99929C13.3331 8.80342 11.8407 10.266 9.99978 10.266C8.15884 10.266 6.66645 8.80342 6.66645 6.99929C6.66645 5.19516 8.15884 3.73262 9.99978 3.73262C11.8407 3.73262 13.3331 5.19516 13.3331 6.99929Z"
                    fill="#FFF04D"
                />
            </g>
        </svg>
    </IconWrapper>
);
