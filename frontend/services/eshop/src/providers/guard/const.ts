import { LINKS } from "@/entities/routing";

export const GUARD_ROUTES = [
  LINKS.PERSONAL + LINKS.WALLET,
  LINKS.PERSONAL + LINKS.PROFILE,
  LINKS.PERSONAL + LINKS.ORDERS,
  LINKS.PERSONAL,
];

export const REDIRECT_IF_AUTH = [];
