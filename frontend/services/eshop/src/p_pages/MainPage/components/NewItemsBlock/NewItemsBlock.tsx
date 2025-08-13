"use client";

import { FC } from "react";

import { ChevronRight } from "@lacore/components";

import { LINKS } from "@/entities/routing";
import { BlockTitle, LinkButton } from "@/shared/components";
import { NewItemsList } from "@/widgets";

export const NewItemsBlock: FC = () => (
  <>
    <BlockTitle title="Новинки">
      <LinkButton
        href={LINKS.CATALOG}
        variant={"outline"}
        className="hidden sTablet:flex"
        rightIcon={<ChevronRight />}
      >
        Показать все
      </LinkButton>
    </BlockTitle>

    <NewItemsList />

    <div className="hidden max-sTablet:flex mt-6 w-full justify-center">
      <LinkButton
        href={LINKS.CATALOG}
        variant={"outline"}
        rightIcon={<ChevronRight />}
      >
        Показать все
      </LinkButton>
    </div>
  </>
);
