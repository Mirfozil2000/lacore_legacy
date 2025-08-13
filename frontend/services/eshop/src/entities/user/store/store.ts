import { createEvent, createStore } from "effector";

import { CredentionalCookies } from "@server/types";

import { UserEntity, UserStatusAndPoints } from "../types";

export const authorizationByTokens = createEvent<CredentionalCookies>();

export const $user = createStore<UserEntity | null>(null);

export const authUser = createEvent();
export const logoutUser = createEvent();

export const loadUser = createEvent<UserEntity>();

$user.on(loadUser, (_, user) => user);

export const $userStatusAndPoints = createStore<UserStatusAndPoints | null>(
  null
);
