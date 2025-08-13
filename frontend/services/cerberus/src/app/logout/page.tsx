import { redirect } from "next/navigation";

import { LINKS } from "@/entities/routing";

export default async function Logout() {
  redirect(LINKS.LOGIN);
}
