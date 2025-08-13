"use client";

import { FC, FormEvent, useCallback, useEffect } from "react";

import { useUnit } from "effector-react";
import { useSearchParams } from "next/navigation";

import { LINKS } from "@/entities/routing";
import { $isAuth } from "@/entities/user/store";
import { BaseFormInput } from "@/features/BaseForm";
import { CardHeader, Spinner } from "@/shared/components";

import { AuthorizationFormFooter } from "./components";
import {
  $authorizationStore,
  setAuthFormField,
  submitForm,
  tryAuthFx,
} from "./store";

export const Authorization: FC = () => {
  const searchParams = useSearchParams();
  const [store, isLoading, authorizationCompleted] = useUnit([
    $authorizationStore,
    tryAuthFx.pending,
    $isAuth,
  ]);

  const onSubmit = useCallback((e: FormEvent) => {
    e.preventDefault();
    submitForm();
  }, []);

  useEffect(() => {
    if (authorizationCompleted) {
      const url = new URL(LINKS.HOME, window.location.origin);
      if (searchParams.has("retpath")) {
        url.searchParams.set("retpath", searchParams.get("retpath") || '');
      }
      window.location.href = url.toString();
    }
  }, [authorizationCompleted, searchParams]);

  return (
    <form onSubmit={onSubmit} className="flex flex-col h-full justify-between">
      {isLoading && <Spinner global />}
      <div className="flex flex-col space-y-1.5 mb-4">
        <CardHeader
          title="Авторизация"
          desc="Введите данные вашего аккаунта Lacore"
        />
        <div className="flex flex-col mb-4">
          <BaseFormInput
            wrapperClassName="mb-2"
            placeholder="Логин"
            name="login"
            field={store.login}
            onChange={setAuthFormField}
          />

          <BaseFormInput
            wrapperClassName="mb-2"
            placeholder="Пароль"
            name="password"
            type="password"
            field={store.password}
            onChange={setAuthFormField}
          />
        </div>
      </div>
      <AuthorizationFormFooter submitDisabled={isLoading} />
    </form>
  );
};
