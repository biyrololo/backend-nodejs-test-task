import {
  BadRequestException,
  Controller,
  Get,
  Param,
  Query,
} from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // GET /users
  @Get()
  async getAllUsers() {
    return this.userService.findAll();
  }

  // GET /users/login?login=john_doe
  @Get('search')
  async getUserByLogin(@Query('login') login: string) {
    if (!login) {
      throw new BadRequestException('Login is required');
    }
    return this.userService.findByLogin(login);
  }

  // GET /users/:id
  @Get(':id')
  async getUserById(@Param('id') id: string) {
    const userId = parseInt(id, 10);
    if (isNaN(userId)) {
      throw new BadRequestException('ID must be a number');
    }
    if (userId <= 0) {
      throw new BadRequestException('ID must be greater than 0');
    }
    return this.userService.findOne(userId);
  }
}
