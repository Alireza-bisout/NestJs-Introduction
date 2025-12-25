import { BadGatewayException, BadRequestException, ConflictException, Controller, ForbiddenException, Get, HttpException, HttpStatus, InternalServerErrorException, NotFoundException, Param, ParseIntPipe, Post, UnauthorizedException, UseGuards, UseInterceptors } from '@nestjs/common';
import { LoggerInterceptor } from './interceptor/Logger.interceptor';
import { TransformerInterceptor } from './interceptor/Transformer.interceptor';
import { AuthGuard } from './Guards/auth.guard';
import { CheckYearGurd } from './Guards/CheckYear.guard';

@Controller()
// @UseInterceptors(LoggerInterceptor)
// @UseGuards(AuthGuard)
export class AppController {

  @Get()
  @UseGuards(CheckYearGurd)
  sayHello(): string {
    return "سال نو میلادی مبارک باد"
  }

  @Get("/exception-fillter/:code")
  exceptionFillter(@Param('code', ParseIntPipe) code: number): any {
    switch (code) {
      case 404:
        throw new NotFoundException()
        
      case 401:
        throw new UnauthorizedException()

      case 403:
        throw new ForbiddenException()

      case 409:
        throw new ConflictException()

      case 400:
        throw new BadRequestException()

      case 429:
        throw new HttpException("Too many request", HttpStatus.TOO_MANY_REQUESTS)

      case 500:
        throw new InternalServerErrorException()

      case 502:
        throw new BadGatewayException()


      default:
        break;
    }
  }


}


// Express => app.use("/auth", router)
// Express => app.use("/user", userRouter)
// Express => app.use("/hello", (req,res) => {res.send("Hello Controller")})