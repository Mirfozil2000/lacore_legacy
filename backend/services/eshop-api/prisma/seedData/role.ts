import {
  USER_ROLE_DISTRIBUTOR_ID,
  USER_ROLE_MODERATOR_ID,
  USER_ROLE_WAREHOUSE_ID,
  USER_ROLE_ADMIN_ID,
} from "../../src/lib/constants";

export const roles = [
  { id: USER_ROLE_DISTRIBUTOR_ID, slug: "distributor" },
  { id: USER_ROLE_MODERATOR_ID, slug: "moderator" },
  { id: USER_ROLE_WAREHOUSE_ID, slug: "warehouse" },
  { id: USER_ROLE_ADMIN_ID, slug: "admin" },
];
