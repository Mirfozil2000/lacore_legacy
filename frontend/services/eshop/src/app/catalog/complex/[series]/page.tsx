import { redirect } from "next/navigation";

import { LINKS } from "@/entities/routing";

export default function ComplexSeriesPage() {
  redirect(LINKS.CATALOG);
}
