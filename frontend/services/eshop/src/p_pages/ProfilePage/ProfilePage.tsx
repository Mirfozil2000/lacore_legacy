"use client";
import { FC, useMemo } from "react";

import { ChevronLeft, TextWithBorder } from "@lacore/components";
import { useUnit } from "effector-react";

import { $user } from "@/entities/user";
import { formatBirthday } from "@/entities/user/helpers/formatBirthday";
import { BreadCrumbs } from "@/features";
import { BlockLayout } from "@/layouts";
import {
  LinkButton,
  PageTitle,
  PersonalPromotion,
  Skeleton,
} from "@/shared/components";
import { UserStatus } from "@/widgets";

export const ProfilePage: FC = () => {
  const user = useUnit($user);
  const isLoading = useMemo(() => !user, [user]);

  return (
    <>
      <BlockLayout bg="secondary" padding="breadCrumbs">
        <BreadCrumbs />
        <PageTitle className="bTablet:mt-[36px]" />
      </BlockLayout>
      <BlockLayout bg="secondary" padding="catalog">
        <div className="h-full w-full bg-white rounded-[28px] p-[12px] bbbPhone:p-[24px] flex flex-col gap-[24px]">
          <div className="flex flex-col  gap-[24px]">
            <p className="mb-3 tracking-tight font-semibold text-lg sPhone:text-xl bPhone:text-2xl sTablet:text-3xl">
              Персональные данные
            </p>
            {!user || isLoading ? (
              <div className="flex gap-[12px] max-sTablet:flex-col ">
                {Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton height="44px" width="100%" key={index} />
                ))}
              </div>
            ) : (
              <div className="flex gap-[12px] max-sTablet:flex-col ">
                <TextWithBorder className="px-4 py-2">
                  {user?.name}
                </TextWithBorder>
                <TextWithBorder className="px-4 py-2">
                  {user?.surname}
                </TextWithBorder>
                <TextWithBorder className="px-4 py-2">
                  {formatBirthday(new Date(user?.birthday))}
                </TextWithBorder>
                <TextWithBorder className="px-4 py-2">
                  {user?.gender}
                </TextWithBorder>
              </div>
            )}
          </div>
          <UserStatus size="small" />
          <div className="flex flex-col gap-[24px]">
            <p className="tracking-tight font-semibold text-lg sPhone:text-xl bPhone:text-2xl sTablet:text-3xl">
              Персональные акции
            </p>
            <PersonalPromotion />
          </div>
        </div>
        <LinkButton
          className="flex gap-[8px] my-7 hover:no-underline"
          leftIcon={<ChevronLeft />}
          variant="onlyText"
          href="/personal"
        >
          Вернуться в личный кабинет
        </LinkButton>
      </BlockLayout>
    </>
  );
};
