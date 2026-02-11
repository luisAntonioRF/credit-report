import { Injectable } from '@nestjs/common';
import { CreateThirdPartyServiceDto } from './dto/create-third-party-service.dto';
import { UpdateThirdPartyServiceDto } from './dto/update-third-party-service.dto';

@Injectable()
export class ThirdPartyServiceService {
  create(createThirdPartyServiceDto: CreateThirdPartyServiceDto) {
    return 'This action adds a new thirdPartyService';
  }

  findAll() {
    return `This action returns all thirdPartyService`;
  }

  findOne(id: number) {
    return `This action returns a #${id} thirdPartyService`;
  }

  update(id: number, updateThirdPartyServiceDto: UpdateThirdPartyServiceDto) {
    return `This action updates a #${id} thirdPartyService`;
  }

  remove(id: number) {
    return `This action removes a #${id} thirdPartyService`;
  }
}
