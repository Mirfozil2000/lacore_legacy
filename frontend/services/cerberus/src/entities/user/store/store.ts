import { createEvent, createStore } from "effector";

import { CredentionalCookies } from "@server/types";

import { UserEntity } from "../types";

export const authorizationByTokens = createEvent<CredentionalCookies>();

export const $isAuth = createStore(false);
export const $user = createStore<UserEntity | null>(null);

export const authUser = createEvent();
export const logoutUser = createEvent();

export const loadUser = createEvent<UserEntity>();

$isAuth.on([loadUser, authUser], () => true);
$isAuth.on(logoutUser, () => false);

$user.on(loadUser, (_, user) => user);
