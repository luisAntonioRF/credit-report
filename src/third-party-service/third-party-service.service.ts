import { Injectable, Logger, InternalServerErrorException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { CreateThirdPartyServiceDto } from './dto/create-third-party-service.dto';
import { UpdateThirdPartyServiceDto } from './dto/update-third-party-service.dto';
import { ThirdUtils } from './utils/third.utils';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ThirdPartyServiceService {

  private readonly logger = new Logger(ThirdPartyServiceService.name);

  constructor(private readonly httpService: HttpService, private readonly configService: ConfigService) { }

  async obtainReport(createThirdPartyServiceDto: CreateThirdPartyServiceDto) {

    try {

      const token = await this.obtainToken();

      const accessToken = token.access_token;
      this.logger.log('access token::', accessToken);

      const payload = ThirdUtils.buildPayloadCreditReport(createThirdPartyServiceDto);
      this.logger.log('request payload::', payload);

      const url = `${this.configService.getOrThrow('BASE_URL')}/reporte-de-credito`;

      const { data } = await firstValueFrom(
        this.httpService.post(url, payload, {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        }),
      );
      this.logger.log(`response:: ${JSON.stringify(data)}`);

      return data;

    } catch (error) {

      this.logger.error('ERR=>', error);

      throw new InternalServerErrorException('Error al obtener el reporte de crédito');
    }
  }

  async obtainToken() {
    try {
      const url = `${this.configService.getOrThrow('BASE_URL_TOKEN')}/token`;

      const form = new URLSearchParams();
      form.append('client_id', this.configService.getOrThrow<string>('CLIENT_ID'));
      form.append('client_secret', this.configService.getOrThrow<string>('CLIENT_SECRET'));
      form.append('username', this.configService.getOrThrow<string>('USERNAME'));
      form.append('password', this.configService.getOrThrow<string>('PASSWORD'));
      form.append('scope', this.configService.getOrThrow<string>('SCOPE'));
      form.append('grant_type', this.configService.getOrThrow<string>('GRANT_TYPE'));

      const { data } = await firstValueFrom(
        this.httpService.post(url, form.toString(), {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }),
      );

      return data;

    } catch (error) {

      this.logger.error('ERR=>', error);

      throw new InternalServerErrorException('Error al obtener el token');
    }
  }

}
