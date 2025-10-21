import { LogContext, Logger as MikroLogger } from '@mikro-orm/core';
import { LoggerNamespace, LoggerOptions } from '@mikro-orm/postgresql';
import { Logger } from '@nestjs/common';

export class MikroNestLogger implements MikroLogger {
  private nestLogger = new Logger('MikroORM');
  private debugMode = false;

  constructor(private readonly options: LoggerOptions) {}

  log(namespace: LoggerNamespace, message: string): void {
    this.nestLogger.debug(`[${namespace}] ${message}`);
  }

  logQuery(context: LogContext): void {
    // context.sql, context.took, context.bindings 등 다양한 정보 포함
    const { sql, took } = context;
    this.nestLogger.debug(`[QUERY] ${sql}${took ? ` [${took} ms]` : ''}`);
  }

  error(message: string): void {
    this.nestLogger.error(`[ERROR] ${message}`);
  }

  warn(message: string): void {
    this.nestLogger.warn(`[WARN] ${message}`);
  }

  setDebugMode(mode: boolean): void {
    this.debugMode = mode;
  }

  isEnabled(): boolean {
    return this.debugMode;
  }
}
