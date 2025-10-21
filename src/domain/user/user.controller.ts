import {
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly service: UserService) {}

  @Post('')
  public async createUser(@Query('name') name: string) {
    return await this.service.createUser(name);
  }

  @Get(':name')
  public async getUserByName(@Param('name') name: string) {
    return await this.service.getUserByName(name);
  }

  @Patch(':name')
  public async patchUser(
    @Param('name') name: string,
    @Query('new-name') newName: string,
  ) {
    return await this.service.updateUserByName(name, newName);
  }

  @Delete(':name')
  public async delUser(@Param('name') name: string) {
    return await this.service.deleteUserByName(name);
  }
}
