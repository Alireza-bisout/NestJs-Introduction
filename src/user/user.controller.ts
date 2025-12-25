import { Body, Controller, Get, Param, ParseIntPipe, Post, ValidationPipe } from "@nestjs/common";
import { UserService } from "./user.service";
import { CreateUserDto, LoginrDto } from "./user.dto";
import { EmailValidationPipe } from "./pipes/email.pipe";

@Controller('/user')
export class UserController {

    constructor(private userService: UserService) { }

    @Get()
    find() {
        return this.userService.find()
    }

    @Post("/register")
    register(@Body("email", EmailValidationPipe) email: string) {
        return email
    }

    @Post("/login")
    login(@Body() loginDto: LoginrDto) {
        return loginDto
    }

    @Post()
    create(@Body() userDto: CreateUserDto) {
        this.userService.create(userDto)
        return "user Created Successfully"
    }

    @Get("/:id")
    findOne(@Param("id", ParseIntPipe) id: number) {
        return this.userService.findOne(id)
    }
}

