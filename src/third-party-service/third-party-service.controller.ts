import { Controller, Get, Post, Body, Patch, Param, Delete, Logger, InternalServerErrorException, HttpCode } from '@nestjs/common';
import { ThirdPartyServiceService } from './third-party-service.service';
import { CreateThirdPartyServiceDto } from './dto/create-third-party-service.dto';
import { UpdateThirdPartyServiceDto } from './dto/update-third-party-service.dto';

@Controller('v1')
export class ThirdPartyServiceController {

  private readonly logger = new Logger(ThirdPartyServiceController.name);

  constructor(private readonly thirdPartyServiceService: ThirdPartyServiceService) { }

  @Post("credit-report")
  @HttpCode(200)
  async obtainReport(@Body() createThirdPartyServiceDto: CreateThirdPartyServiceDto) {

    try {

      const responseData = await this.thirdPartyServiceService.obtainReport(createThirdPartyServiceDto);

      return {
        success: true,
        code: 1,
        message: 'Reporte obtenido correctamente',
        data: responseData?.respuesta?.persona ?? {},
      };

    } catch (error) {
      this.logger.error('Error al obtener el reporte =>', error);
      throw new InternalServerErrorException('Error al obtener el reporte');
    }

  }

  @Get()
  obtainToken() {
    return this.thirdPartyServiceService.obtainToken();
  }

}
