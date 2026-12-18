import { Controller, Get, Param  } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('usersdata')
export class UserController {
    constructor(private usersService: UsersService) {}
    @Get(":id/order/:orderId")
    getUser(@Param('id') id: string, @Param('orderId') orderId: string) {
        return this.usersService.getUser(id,orderId);
    }
}