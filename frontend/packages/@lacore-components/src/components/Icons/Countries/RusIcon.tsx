import { FC } from "react";
import React from "react";

import { IconWrapper } from "../IconWrapper";

export const RusIcon: FC<{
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
            <rect
                x="0.25"
                y="0.25"
                width="19.5"
                height="13.5"
                rx="1.75"
                fill="white"
                stroke="#F5F5F5"
                strokeWidth="0.5"
            />
            <mask
                id="mask0_562_686"
                // style="mask-type:luminance"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="20"
                height="14"
            >
                <rect
                    x="0.25"
                    y="0.25"
                    width="19.5"
                    height="13.5"
                    rx="1.75"
                    fill="white"
                    stroke="white"
                    strokeWidth="0.5"
                />
            </mask>
            <g mask="url(#mask0_562_686)">
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0 9.33366H20V4.66699H0V9.33366Z"
                    fill="#0C47B7"
                />
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M0 13.9997H20V9.33301H0V13.9997Z"
                    fill="#E53B35"
                />
            </g>
        </svg>
    </IconWrapper>
);
