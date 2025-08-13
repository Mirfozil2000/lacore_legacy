import { useMemo } from "react";

import { usePathname } from "next/navigation";

import { pathNameList } from "./consts";
import { LINKS } from "./types";

export const useGetBreadCrumbsAndTitle = () => {
  const path = usePathname();

  const breadcrumbs = useMemo(() => {
    let splittedPath = path.split("/").filter(Boolean);

    const res: {
      title: string;
      breadcrumbs: string;
      path: string;
    }[] = [];

    res.push({
      title: pathNameList[LINKS.MAIN].title,
      breadcrumbs: pathNameList[LINKS.MAIN].breadcrumbs,
      path: LINKS.MAIN,
    });

    if (splittedPath.length === 0) {
      return res;
    }

    splittedPath = splittedPath.map((el) => "/" + el);
    splittedPath.reverse();

    let routeToObject = pathNameList;

    let combineRoute = "";

    while (splittedPath.length) {
      const el = splittedPath.pop() || "";

      if (routeToObject && routeToObject[el]) {
        routeToObject = routeToObject[el];
        combineRoute += el;
        res.push({
          title: routeToObject?.title,
          breadcrumbs: routeToObject?.breadcrumbs,
          path: combineRoute,
        });
      } else {
        throw new Error("FAKE PATH");
      }

      if (routeToObject?._FINAL) {
        break;
      }
    }
    return res;
  }, [path]);

  const pageTitle: string = useMemo(
    () => breadcrumbs[breadcrumbs.length - 1].title,
    [breadcrumbs]
  );

  return { breadcrumbs, pageTitle };
};
