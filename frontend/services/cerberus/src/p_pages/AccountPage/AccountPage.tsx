"use client";

import { Button } from "@lacore/components";
import { useUnit } from "effector-react";
import Link from "next/link";

import { LINKS } from "@/entities/routing";
import { formatBirthday } from "@/entities/user/helpers/formatBirthday";
import { $user } from "@/entities/user/store/store";
import { Spinner } from "@/shared/components";

export const AccountPage = () => {
  const user = useUnit($user);

  if (!user) {
    return (
      <div className="flex flex-col justify-between h-[100%]">
        <h2 className="font-bold text-center">Аккаунт</h2>
        <div className="flex justify-center h-full w-full items-center">
          <Spinner />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between">
      <h2 className="font-bold text-center">Аккаунт</h2>
      <ul className="mt-4 mb-4">
        <li className="flex justify-between">
          <span>Имя:</span> <span>{user.name}</span>
        </li>
        <li className="flex justify-between">
          <span>Фамилия:</span> <span>{user.surname}</span>
        </li>
        <li className="flex justify-between mt-1">
          <span>Почта:</span> <span>{user.email}</span>
        </li>
        <li className="flex justify-between">
          <span>Телефон:</span> <span>{user.phoneNumber}</span>
        </li>
        <li className="flex justify-between mt-1">
          <span>Дата рождения:</span>
          <span>{formatBirthday(new Date(user.birthday))}</span>
        </li>
        <li className="flex justify-between">
          <span>Ваш пол:</span> <span>{user.gender}</span>
        </li>
        <li className="flex justify-between mt-1">
          <span>Ваш рег номер:</span> <span>{user.id}</span>
        </li>
        <li className="flex justify-between mt-1">
          <span>Ваш спонсор:</span> <span>{user.sponsorUid}</span>
        </li>
      </ul>
      <div className="flex justify-center mt-2">
        <Link href={LINKS.LOGOUT} prefetch={false}>
          <Button variant="default">Выйти из аккаунта</Button>
        </Link>
      </div>
    </div>
  );
};
