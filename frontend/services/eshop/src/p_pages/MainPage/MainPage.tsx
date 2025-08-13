import { config } from "@/entities/config";
import { BlockLayout } from "@/layouts";
import { UserStatus } from "@/widgets";

import {
  CarouselBlock,
  CatalogBlock,
  ProffitableBlock,
  RecommendedItemsBlock,
  DontMissBlock,
  NewItemsBlock,
} from "./components";

export function MainPage() {
  const isAuth = config.isAuth;
  return (
    <>
      <BlockLayout bg="secondary" padding="MainPageCarouselBlock">
        <CarouselBlock />
      </BlockLayout>
      <BlockLayout bg="white">
        <CatalogBlock />
      </BlockLayout>
      {isAuth && (
        <BlockLayout bg="secondary" padding="MainPageCarouselBlock">
          <UserStatus size="big" />
        </BlockLayout>
      )}
      <BlockLayout bg={isAuth ? "white" : "secondary"}>
        <NewItemsBlock />
      </BlockLayout>
      <BlockLayout bg={isAuth ? "secondary" : "white"}>
        <ProffitableBlock />
      </BlockLayout>
      <BlockLayout bg={isAuth ? "white" : "secondary"}>
        <RecommendedItemsBlock />
      </BlockLayout>
      <BlockLayout bg={isAuth ? "secondary" : "white"}>
        <DontMissBlock />
      </BlockLayout>
    </>
  );
}
