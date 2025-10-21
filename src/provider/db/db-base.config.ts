// src/provider/db/db.base.ts
import { Migrator } from '@mikro-orm/migrations';
import { PostgreSqlDriver } from '@mikro-orm/postgresql';
import { User } from '../../domain/entities/user.entity';
import { MikroNestLogger } from './db.logger';

export const baseDbConfig = {
  entities: [User],
  driver: PostgreSqlDriver,
  extensions: [Migrator],
  loggerFactory: (options) => new MikroNestLogger(options),
};
