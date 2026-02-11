import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ThirdPartyServiceModule } from './third-party-service/third-party-service.module';

@Module({
  imports: [ThirdPartyServiceModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
