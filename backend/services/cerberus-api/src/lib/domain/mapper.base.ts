import { Entity } from './entity.base';

export interface Mapper<
  DomainEntity extends Entity<any>,
  DBRecord,
  Response = any,
> {
  toDatabase(entity: DomainEntity): DBRecord;
  toEntity(dbRecord: DBRecord): Promise<DomainEntity>;
  toResponse(entity: DomainEntity): Response;
}
