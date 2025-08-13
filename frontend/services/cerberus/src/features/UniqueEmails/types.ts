export type UniqueEmailsStore = {
  [email: string]: boolean;
};

export type UpdateUniqueEmailsProps = {
  email: string;
  unique: boolean;
};
