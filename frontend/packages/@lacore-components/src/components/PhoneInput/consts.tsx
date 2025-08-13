import { ReactNode } from "react";
import React from "react";

import { RusIcon, UzbIcon } from "../Icons";

export interface CountryCode {
  value: string;
  slug: COUNTRY_SLUG;
  flag: ReactNode;
  label: string;
  code: string;
  mask: string;
}

export enum COUNTRY_SLUG {
  RU = "ru",
  UZ = "uz",
}

export const countries: CountryCode[] = [
  {
    value: "1",
    slug: COUNTRY_SLUG.UZ,
    flag: <UzbIcon className={"mr-1"} />,
    label: "Узбекистан (+998)",
    code: "+998",
    mask: "__ _______",
  },
  {
    value: "2",
    slug: COUNTRY_SLUG.RU,
    flag: <RusIcon className={"mr-1"} />,
    label: "Россия (+7)",
    code: "+7",
    mask: "(___) _______",
  },
  // {
  //     value: "3",
  //     flag: <KyrIcon className={"mr-1"} />,
  //     label: "Киргизия (+996)",
  //     code: "+996",
  //     mask: "___ ______",
  // },
  // {
  //     value: "4",
  //     flag: <KazIcon className={"mr-1"} />,
  //     label: "Казахстан (+7)",
  //     code: "+7",
  //     mask: "(___) _______",
  // },
  // {
  //     value: "5",
  //     flag: <TadIcon className={"mr-1"} />,
  //     label: "Таджикистан (+992)",
  //     code: "+992",
  //     mask: "___ ______",
  // },
];
