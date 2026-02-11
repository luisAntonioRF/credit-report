import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ThirdPartyServiceService } from './third-party-service.service';
import { CreateThirdPartyServiceDto } from './dto/create-third-party-service.dto';
import { UpdateThirdPartyServiceDto } from './dto/update-third-party-service.dto';

@Controller('third-party-service')
export class ThirdPartyServiceController {
  constructor(private readonly thirdPartyServiceService: ThirdPartyServiceService) {}

  @Post()
  create(@Body() createThirdPartyServiceDto: CreateThirdPartyServiceDto) {
    return this.thirdPartyServiceService.create(createThirdPartyServiceDto);
  }

  @Get()
  findAll() {
    return this.thirdPartyServiceService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.thirdPartyServiceService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateThirdPartyServiceDto: UpdateThirdPartyServiceDto) {
    return this.thirdPartyServiceService.update(+id, updateThirdPartyServiceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.thirdPartyServiceService.remove(+id);
  }
}
