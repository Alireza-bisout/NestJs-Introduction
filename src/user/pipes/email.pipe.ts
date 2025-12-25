import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";

@Injectable()
export class EmailValidationPipe implements PipeTransform {
    transform(value: any) {
        console.log(value)
        const emailRegex = /^[a-zA-Z0-9_.]{3,30}@[a-zA-z0-9]{2,10}\.[a-zA-Z]{2,20}$/
        if (emailRegex.test(value)) return value
        throw new BadRequestException("invaild email format")
    }
}