import { Entity, PrimaryKey, Property } from '@mikro-orm/core';

@Entity()
export class User {
  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
  }

  @PrimaryKey()
  id: string;

  @Property({
    unique: true,
  })
  name: string;
}
