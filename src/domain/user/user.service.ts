import { EntityManager } from '@mikro-orm/core';
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { User } from '../entities/user.entity';

@Injectable()
export class UserService {
  constructor(private readonly em: EntityManager) {}

  public async createUser(name: string) {
    const existUser = await this.em.count(User, {
      name,
    });

    if (existUser > 0) {
      throw new ConflictException(`User ${name} is already registered`);
    }

    const newUser = new User(randomUUID(), name);

    await this.em.persistAndFlush(newUser);

    return newUser;
  }

  public async getUserByName(name: string) {
    const existUser = await this.em.findOne(User, {
      name,
    });

    if (!existUser) {
      throw new NotFoundException('User not found');
    }

    return existUser;
  }

  public async updateUserByName(name: string, newName: string) {
    const existUser = await this.em.findOne(User, {
      name,
    });

    if (!existUser) {
      throw new NotFoundException('User not found');
    }

    existUser.name = newName;

    await this.em.flush();
  }

  public async deleteUserByName(name: string) {
    await this.em.nativeDelete(User, {
      name,
    });
  }
}
