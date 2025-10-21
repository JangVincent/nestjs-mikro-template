// src/common/middleware/mikro-request-context.middleware.ts
import { MikroORM, RequestContext } from '@mikro-orm/core';
import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class MikroRequestContextMiddleware implements NestMiddleware {
  constructor(private readonly orm: MikroORM) {}

  use(req: any, res: any, next: () => void) {
    RequestContext.create(this.orm.em, next);
  }
}
