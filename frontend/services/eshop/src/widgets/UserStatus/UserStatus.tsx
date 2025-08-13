"use client";
import { FC, useEffect, useMemo } from "react";

import { useUnit } from "effector-react";

import {
  $userStatusAndPoints,
  $user,
  rankSlugTranslate,
} from "@/entities/user";
import { ActivityCircle, CopyButton, Skeleton } from "@/shared/components";
import { cn } from "@/shared/utils";

import {
  $userActivity,
  $userActivityLoading,
  loadUserActivity,
} from "../WalletOperations/store";

type UserStatusProps = {
  size: "big" | "small";
};

export const UserStatus: FC<UserStatusProps> = ({ size }) => {
  const [userStatusAndPoints, userActivity, useractivityLoading, user] =
    useUnit([$userStatusAndPoints, $userActivity, $userActivityLoading, $user]);

  const isLoading = useMemo(() => !user, [user]);
  const copyLink = "barabarabara";

  useEffect(() => {
    loadUserActivity();
  }, []);
  return (
    <div
      className={cn(
        "w-full bg-white   rounded-[28px] flex max-mbTablet:flex-col max-mbTablet:gap-6",
        size === "big" ? "p-[24px]" : "p-0"
      )}
    >
      <div className={`flex flex-col gap-[24px] justify-between`}>
        <h2
          className={cn(
            "font-extrabold flex items-center",
            size === "big"
              ? "max-bTablet:font-semibold text-[20px] bPhone:text-[24px] sTablet:text-[30px] bTablet:text-[48px]"
              : "mb-3 tracking-tight font-semibold text-lg sPhone:text-xl bPhone:text-2xl sTablet:text-3xl"
          )}
        >
          <span className="text-[#604C43] mr-1">Ваш статус: </span>
          {isLoading ? (
            <Skeleton className="w-[180px] h-[32px] sTablet:w-[210px] sTablet:h-[40px]" />
          ) : userStatusAndPoints?.grade ? (
            rankSlugTranslate[userStatusAndPoints.grade]
          ) : (
            "-"
          )}
        </h2>
        <div className="flex w-full gap-[24px] max-mbTablet:flex-col  ">
          <div className="flex flex-col gap-[12px] w-1/2 max-mbTablet:w-full  h-full">
            <h4 className="flex font-semibold sTablet:text-[24px] sPhone:text-[20px] text:[18px]  items-center">
              <span className="text-[#604C43] whitespace-nowrap mr-1">
                Ваш номер:
              </span>
              {isLoading ? (
                <Skeleton height="32px" className="min-w-[150px]" />
              ) : (
                user?.uid
              )}
            </h4>
            <span className="font-manrope text-base font-normal leading-6 tracking-normal text-left">
              Помните, что ваши партнёры — это ваша команда. Приглашая их
              присоединиться, обязательно укажите ваш номер спонсора при
              регистрации или предоставьте реферальную ссылку. Совместно мы
              достигнем больших результатов!
            </span>
          </div>
        </div>
        <div className=" flex gap-[12px]  max-mbTablet:flex-row max-bPhone:flex-col justify-items-end">
          <CopyButton
            className="w-[180px]"
            value={copyLink}
            disabled={!userStatusAndPoints}
          >
            Поделиться ссылкой
          </CopyButton>
          <CopyButton
            className="w-[180px]"
            value={user?.uid || ""}
            variant="outline"
            disabled={!userStatusAndPoints}
          >
            Скопировать номер
          </CopyButton>
        </div>
      </div>

      <div className="flex flex-col gap-[12px] items-center justify-center max-mbTablet:w-full max-mbTablet:gap-[16px]">
        <ActivityCircle
          isLoading={useractivityLoading}
          points={userActivity}
          maxPoints={70}
          colorOfOuter="bg-[#fff5e9]"
          text={"ББ"}
        />
        <h4 className="font-manrope text-2xl font-semibold leading-8 tracking-tighter text-center max-bPhone:text-xl">
          Активность в этом месяце
        </h4>
      </div>
    </div>
  );
};
