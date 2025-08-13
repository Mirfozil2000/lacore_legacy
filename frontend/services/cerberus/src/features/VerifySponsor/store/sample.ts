import { sample } from "effector";

import { loadSponsorByUidFx } from "./effect";
import { loadSponsorByUid, setIsDataLoading, updateSponsors } from "./store";

sample({
  clock: loadSponsorByUid,
  target: loadSponsorByUidFx,
});

sample({
  clock: loadSponsorByUid,
  fn: () => true,
  target: setIsDataLoading,
});

sample({
  clock: loadSponsorByUidFx.finally,
  fn: () => false,
  target: setIsDataLoading,
});

sample({
  clock: loadSponsorByUidFx.doneData,
  target: updateSponsors,
});
