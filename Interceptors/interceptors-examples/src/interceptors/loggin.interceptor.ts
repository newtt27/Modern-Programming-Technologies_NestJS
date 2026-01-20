import { Injectable, NestInterceptor } from '@nestjs/common';
import { ExecutionContext, CallHandler } from '@nestjs/common/interfaces';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class LogginInterceptor implements NestInterceptor{
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {

        const now = Date.now(); //Lấy thời gian bắt đầu

        //Trả về kết quả sau khi xử lý //Như trong đoạn code này là trả về thời gian xử lý của request
        return next.handle().pipe(
            map((data) => {
                const duration = Date.now() - now;
                return{
                    ...data,
                    processing_time: `${duration}ms`
                }
            })
        ); 
    }
}