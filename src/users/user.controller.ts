import { Controller, Get  } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('usersdata')
export class UserController {
    constructor(private usersService: UsersService) {}
    @Get()
    getUsers() {
        return this.usersService.getUsers();
    }
}