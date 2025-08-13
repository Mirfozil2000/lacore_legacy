export enum SeriesSlug {
  CAVIAR = "black_caviar",
  SYN_AKE = "syn_ake",
  WHITE = "whitening",
  SNAIL = "snail",
  TEA_TREE = "tea_tree",
  HYAL_ACID = "hyaluronic_acid",
}

export const SeriesTranslation = {
  [SeriesSlug.CAVIAR]: "Black Caviar",
  [SeriesSlug.SYN_AKE]: "Synake",
  [SeriesSlug.WHITE]: "Whitening",
  [SeriesSlug.SNAIL]: "Snail",
  [SeriesSlug.TEA_TREE]: "Tea Tree",
  [SeriesSlug.HYAL_ACID]: "Hyaluronic Acid",
};

export const seriesList: SeriesSlug[] = [
  SeriesSlug.CAVIAR,
  SeriesSlug.SYN_AKE,
  SeriesSlug.WHITE,
  SeriesSlug.SNAIL,
  SeriesSlug.TEA_TREE,
  SeriesSlug.HYAL_ACID,
];
