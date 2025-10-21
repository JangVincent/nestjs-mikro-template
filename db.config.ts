import { defineConfig } from '@mikro-orm/core';
import { Migrator } from '@mikro-orm/migrations';
import { PostgreSqlDriver } from '@mikro-orm/postgresql';
import { User } from 'src/domain/entities/user.entity';
import { MikroNestLogger } from 'src/provider/db/db.logger';

export default defineConfig({
  entities: [User],
  driver: PostgreSqlDriver,
  dbName: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  host: process.env.DB_HOST,
  port: 5432,
  debug: process.env.NODE_ENV !== 'production',
  extensions: [Migrator],
  loggerFactory: (options) => new MikroNestLogger(options),
});
