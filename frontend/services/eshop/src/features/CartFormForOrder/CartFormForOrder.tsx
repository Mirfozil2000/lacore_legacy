"use client";

import { FC, FormEvent, useCallback, useEffect, useMemo } from "react";

import { Input } from "@lacore/components";
import { useUnit } from "effector-react";

import { $orderData, setOrderData } from "@/entities/cart";
import { $user } from "@/entities/user";

export const CartFormForOrder: FC = () => {
  const [user, orderData] = useUnit([$user, $orderData]);

  const name = useMemo(() => orderData.recepientName, [orderData]);
  const middleName = useMemo(() => orderData.recepientMiddlename, [orderData]);
  const surename = useMemo(() => orderData.recepientSurname, [orderData]);
  const number = useMemo(() => orderData.recepientPhonenumber, [orderData]);

  const handleChangeName = useCallback((event: FormEvent<HTMLInputElement>) => {
    setOrderData({ recepientName: event.currentTarget.value });
  }, []);

  const handleChangeMiddlename = useCallback(
    (event: FormEvent<HTMLInputElement>) =>
      setOrderData({ recepientMiddlename: event.currentTarget.value }),
    []
  );

  const handleChangeSurname = useCallback(
    (event: FormEvent<HTMLInputElement>) =>
      setOrderData({ recepientSurname: event.currentTarget.value }),
    []
  );

  const handleChangeNumber = useCallback(
    (event: FormEvent<HTMLInputElement>) =>
      setOrderData({ recepientPhonenumber: event.currentTarget.value }),
    []
  );

  useEffect(() => {
    setOrderData({
      recepientName: user?.name || "",
      recepientSurname: user?.surname || "",
      recepientPhonenumber: user?.phoneNumber || "",
    });
  }, [user]);

  return (
    <>
      <div className="flex gap-[6px] flex-col">
        <p>Укажите имя и фамилию получателя</p>
        <div className="flex max-sPhone:flex-col flex-row gap-[12px] ">
          <Input placeholder="Имя" value={name} onChange={handleChangeName} />
          <Input
            placeholder="Отчество"
            value={middleName}
            onChange={handleChangeMiddlename}
          />
          <Input
            placeholder="Фамилия"
            value={surename}
            onChange={handleChangeSurname}
          />
        </div>
      </div>
      <div className="flex gap-[6px] flex-col">
        <p>Укажите номер телефона</p>
        <Input
          placeholder="Номер телефона"
          className="w-[50%] max-bPhone:w-full"
          value={number}
          onChange={handleChangeNumber}
        />
      </div>
      <p>Пришлем уведомление о статусе доставки на указанный номер телефона</p>
    </>
  );
};
