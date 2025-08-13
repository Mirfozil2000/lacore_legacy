import { RegionVO } from "@core/domain/values-object";

export type UsersPersonalPointsEntityProps = {
  userId: number;
  region: RegionVO;
  personalPoints: number;
  yearMonth: number;
  createdAt?: Date;
};

export type UsersPersonalPointsDbRecord = {
  id: number;
  user_id: number;
  region_id: number;
  personal_points: number;
  year_month: number;
  created_at: Date;
};

export type UsresPersonalPointsResponse = {
  id: number;
  userId: number;
  regionId: number;
  regionSlug: string;
  personalPoints: number;
  yearMonth: number;
  createdAt?: Date;
};
