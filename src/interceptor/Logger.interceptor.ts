import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { tap } from "rxjs";


@Injectable()
export class LoggerInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler<any>) {
        // before

        console.log("Before route handler")
        console.log(Date.now())

        // after
        return next.handle().pipe(tap(() => console.log("After route Handler...", Date.now())))
    }
}