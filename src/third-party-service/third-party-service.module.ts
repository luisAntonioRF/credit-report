import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ThirdPartyServiceService } from './third-party-service.service';
import { ThirdPartyServiceController } from './third-party-service.controller';
import { APP_PIPE } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';

@Module({
  imports: [HttpModule],
  controllers: [ThirdPartyServiceController],
  providers: [
    ThirdPartyServiceService,
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        stopAtFirstError: true,
        skipMissingProperties: false,
        skipNullProperties: false,
        skipUndefinedProperties: false,
      }),
    },
  ],
})
export class ThirdPartyServiceModule { }
