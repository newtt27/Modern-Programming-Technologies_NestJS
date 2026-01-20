import { Controller, UseInterceptors } from '@nestjs/common';
import {Get} from '@nestjs/common';
import { LogginInterceptor } from '../interceptors/loggin.interceptor';

@Controller('logging')
// @UseInterceptors(LogginInterceptor)
export class LoggingController {

    @Get()
    getResult(){
        return {message: 'Logging Success'};
    }

}
