export interface RepositoryBase<Entity> {
  update: (entity: Entity) => Promise<Entity>;
  create: (entity: Entity) => Promise<Entity>;
}
