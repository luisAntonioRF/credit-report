import { Module } from '@nestjs/common';
import { ThirdPartyServiceService } from './third-party-service.service';
import { ThirdPartyServiceController } from './third-party-service.controller';

@Module({
  controllers: [ThirdPartyServiceController],
  providers: [ThirdPartyServiceService],
})
export class ThirdPartyServiceModule {}
