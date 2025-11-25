import { Injectable } from '@nestjs/common';
import { CreateOrgUnitDto } from './dto/create-org_unit.dto';
import { UpdateOrgUnitDto } from './dto/update-org_unit.dto';

@Injectable()
export class OrgUnitsService {
  create(createOrgUnitDto: CreateOrgUnitDto) {
    return 'This action adds a new orgUnit';
  }

  findAll() {
    return `This action returns all orgUnits`;
  }

  findOne(id: number) {
    return `This action returns a #${id} orgUnit`;
  }

  update(id: number, updateOrgUnitDto: UpdateOrgUnitDto) {
    return `This action updates a #${id} orgUnit`;
  }

  remove(id: number) {
    return `This action removes a #${id} orgUnit`;
  }
}
