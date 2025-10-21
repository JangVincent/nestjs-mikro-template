// src/provider/db/db.config.ts (CLI용)
import { defineConfig } from '@mikro-orm/postgresql';
import { baseDbConfig } from './db-base.config';

// For CLI
export default defineConfig({
  ...baseDbConfig,
  dbName: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  host: process.env.DB_HOST,
  port: 5432,
});
