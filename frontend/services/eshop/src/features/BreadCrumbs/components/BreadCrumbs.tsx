"use client";

import { FC } from "react";

import Link from "next/link";

import { useGetBreadCrumbsAndTitle } from "@/entities/routing";

export const BreadCrumbs: FC<{ params?: string }> = ({ params }) => {
  const { breadcrumbs } = useGetBreadCrumbsAndTitle(); //тут приходят params если params то last тоже link

  return (
    <div className="h-4">
      <span className="flex text-xs font-medium text-[#736B68]">
        {breadcrumbs?.map((el, id) => (
          <span key={id} className="flex">
            {id !== breadcrumbs.length - 1 ? (
              <Link
                className="cursor-pointer hover:text-[#372D28]"
                href={el.path}
              >
                {el.title}
              </Link>
            ) : params ? (
              <Link
                className="cursor-pointer hover:text-[#372D28]"
                href={el.path}
              >
                {el.title}
              </Link>
            ) : (
              <p className="text-[#372D28]">{el.title}</p>
            )}

            <p className="mx-1">{id !== breadcrumbs.length - 1 ? "/" : ""}</p>
          </span>
        ))}
      </span>
    </div>
  );
};
