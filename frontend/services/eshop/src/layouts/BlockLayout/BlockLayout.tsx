import { FC, ReactNode } from "react";

import { cva } from "class-variance-authority";

const BlockLayoutVariants = cva("w-full m-auto", {
  variants: {
    bg: {
      default: "bg-primary",
      white: "bg-white",
      primary: "bg-primary",
      secondary: "bg-secondary",
    },
    padding: {
      default:
        "pb-[40px] pt-[32px] bPhone:pt-[40px] bPhone:pb-[52px] bPhone:pt-[52px] sTablet:pt-[80px] sTablet:pb-[100px]",
      MainPageCarouselBlock: "py-[52px] mTablet:py-[100px]",
      breadCrumbs: "pt-6",
      catalog: "pb-[100px] pt-6 sPhone:pt-9 sTablet:pt-[52px]",
      Item: "pb-[30px] sPhone:pb-9 sTablet:pb-[52px] pt-8 sPhone:pt-10 sTablet:pt-9",
      zero: "p-[0px]",
    },
  },
  defaultVariants: {
    bg: "default",
    padding: "default",
  },
});
interface BlockLayoutProps {
  children?: ReactNode;
  bg?: "white" | "primary" | "secondary";
  padding?:
    | "default"
    | "MainPageCarouselBlock"
    | "breadCrumbs"
    | "catalog"
    | "Item"
    | "zero";
  bgImage?: string;
}

export const BlockLayout: FC<BlockLayoutProps> = ({
  children,
  bg,
  padding,
}) => (
  <section className={BlockLayoutVariants({ bg, padding })}>
    <div
      className={`max-w-[1280px] mx-auto max-bPhone:px-3 bPhone:px-[18px] sTablet:px-6 sLaptop:px-7`}
    >
      {children}
    </div>
  </section>
);
