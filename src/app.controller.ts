import { Controller, Get, Post } from '@nestjs/common';

@Controller()
export class AppController {

  @Get()
  sayHello(): string {
    return "Hello Controller"
  }


}


// Express => app.use("/auth", router)
// Express => app.use("/user", userRouter)
// Express => app.use("/hello", (req,res) => {res.send("Hello Controller")})