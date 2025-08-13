import { createEvent, createStore } from "effector";

import { loadingStore } from "@/shared/store/isLoading";

import { SponsorMap, UpdateSponsorProps } from "../types";

export const $sponsors = createStore<SponsorMap>({});
export const updateSponsors = createEvent<UpdateSponsorProps | null>();

export const { $isDataLoading, setIsDataLoading } = loadingStore();

$sponsors.on(updateSponsors, (store, sponsor) => {
  if (!sponsor || !sponsor.exist) {
    return store;
  }

  return {
    ...store,
    [sponsor.uid]: sponsor.fullName || '',
  };
});

export const loadSponsorByUid = createEvent<string>();
