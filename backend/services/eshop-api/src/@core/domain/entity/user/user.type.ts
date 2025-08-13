import { GenderVO } from "@core/domain/values-object/gender/gender.vo";
import { RegionVO } from "@core/domain/values-object/region/region.vo";
import { RolesVO } from "@core/domain/values-object/role/role.vo";

export interface UserEntityProps {
  uid: string;

  name: string;
  surname: string;
  birthday: Date;
  phonenumber: string;
  email: string;

  isIp: boolean;

  password: string;

  gender: GenderVO;
  role: RolesVO;
  region: RegionVO;

  sponsorUid: string;

  isActive: boolean;
}

export interface CreateUserEntityProps {
  uid?: string;
  name: string;
  surname: string;
  birthday: Date;
  email: string;
  phonenumber: string;
  gender: GenderVO;
  password: string;
  sponsorUid: string;
  isIp: boolean;
}

export interface UserEntityResponse {
  uid: UserEntityProps["uid"];
  name: UserEntityProps["name"];
  surname: UserEntityProps["surname"];
  email: UserEntityProps["email"];
  phonenumber: UserEntityProps["phonenumber"];
  region: string;
  gender: string;
  role: string;
  sponsorUid: UserEntityProps["sponsorUid"] | undefined | null;
  birthday: Date;
  id: number;
  isIp: boolean;
}

export interface UserPPRepsonse {
  id: number;
  user_id: number;
  region_id: number;
  personal_points: number;
  year_month: number;
  created_at: Date;
}
