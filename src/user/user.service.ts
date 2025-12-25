import { Injectable } from "@nestjs/common";
import { AppService } from "src/app.service";

@Injectable()
export class UserService {

    constructor(private appService: AppService){}


    private users: any[] = []
    find() {
        return this.users
    }

    create(userData: any) {
        if (this.users && Array.isArray(this.users)) this.users.push(userData)
    }

    findOne(id: number) {
        return this.users.find(user => user.id === id)
    }

}