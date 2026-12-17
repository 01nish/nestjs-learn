import { Injectable } from "@nestjs/common";

@Injectable()
export class UsersService {
    getUsers() {
        return ['Ankush', 'Rohit', 'Saurabh','Arnit','Aarav'];
    }
}