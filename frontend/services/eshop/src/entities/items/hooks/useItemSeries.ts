import { useMemo } from "react";

import { SeriesTranslation } from "../series";
import { Item } from "../types";

export function useItemSeries(item: Item) {
  return useMemo(
    () => ({
      hasSeries: Boolean(item.seriesSlug),
      series: item.seriesSlug ? SeriesTranslation[item.seriesSlug] : "",
    }),
    [item]
  );
}
