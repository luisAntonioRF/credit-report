import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { ThirdPartyServiceModule } from './third-party-service/third-party-service.module';
import { BasicAuthMiddleware } from './middleware/basic-auth.middleware';


@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
  }), ThirdPartyServiceModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(BasicAuthMiddleware)
      .forRoutes('*');
  }
}
