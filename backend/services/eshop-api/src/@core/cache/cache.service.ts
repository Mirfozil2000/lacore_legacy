import { Injectable } from '@nestjs/common';

@Injectable()
export class CacheService {
  private readonly cache = new Map<string, any>();

  get<T>(key: string): T | undefined {
    return this.cache.get(key);
  }

  set<T>(key: string, value: T): void {
    this.cache.set(key, value);
  }
}
