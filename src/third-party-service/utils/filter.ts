import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from "@nestjs/common";

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: HttpException, host: ArgumentsHost) {
        const res = host.switchToHttp().getResponse();
        const status = exception.getStatus();
        const error = exception.getResponse();

        const message =
            typeof error === 'string'
                ? error
                : (error as any).message;

        res.status(status).json({
            success: false,
            code: 0,
            message,
            data: {},
        });
    }
}