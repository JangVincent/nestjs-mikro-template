// provider/db/db.module.ts
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { baseDbConfig } from './db-base.config';

@Module({
  imports: [
    MikroOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        ...baseDbConfig,
        dbName: config.get('DB_NAME'),
        user: config.get('DB_USER'),
        password: config.get('DB_PASS'),
        host: config.get('DB_HOST'),
        port: parseInt(config.get('DB_PORT') ?? '5432', 10),
      }),
    }),
  ],
})
export class DatabaseModule {}
