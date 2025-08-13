import { validateOrReject } from "class-validator";
import { ArgumentNotProvidedException } from "@lib/exception";
import { Guard } from "@lib/guard";
import { FieldsOnly } from "./types.base";

export type QueryProps<T> = FieldsOnly<Omit<T, keyof Query>>;

export class Query {
  constructor(props: unknown) {
    if (Guard.isEmpty(props)) {
      throw new ArgumentNotProvidedException({
        message: "query_props_not_provided",
      });
    }
  }

  async validate(): Promise<void> {
    await validateOrReject(this);
  }
}
