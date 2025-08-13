import { FC } from "react";

import { Badge } from "@lacore/components";

export const NewItemTag: FC = () => (
  <Badge
    className="absolute top-[12px] left-[12px] bg-[#FFFAF8]"
    outlineColor="primary"
  >
    Новинка
  </Badge>
);
