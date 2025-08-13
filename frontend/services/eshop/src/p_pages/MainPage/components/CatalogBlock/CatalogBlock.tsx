import { FC } from "react";

import { catalogCards } from "@/entities/catalog";
import { SixGridBlock } from "@/shared/components";

export const CatalogBlock: FC = () => (
  <SixGridBlock items={catalogCards} title="Каталог" />
);
