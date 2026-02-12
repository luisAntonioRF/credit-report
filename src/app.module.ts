import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { ThirdPartyServiceModule } from './third-party-service/third-party-service.module';


@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
  }), ThirdPartyServiceModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
