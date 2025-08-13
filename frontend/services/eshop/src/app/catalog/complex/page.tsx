import { redirect } from "next/navigation";

import { LINKS } from "@/entities/routing";

export default function ComplexPage() {
  redirect(LINKS.CATALOG);
}
