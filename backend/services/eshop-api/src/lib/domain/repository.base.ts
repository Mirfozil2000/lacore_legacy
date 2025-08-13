import { Prisma, PrismaClient } from "@prisma/client";
import { DefaultArgs } from "@prisma/client/runtime/library";
export type Transact = Omit<
  PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>,
  "$connect" | "$disconnect" | "$on" | "$transaction" | "$use" | "$extends"
>;
export interface RepositoryBase<Entity> {
  update: (entity: Entity, tx?: Transact) => Promise<Entity>;
  create: (entity: Entity, tx?: Transact) => Promise<Entity>;
}
