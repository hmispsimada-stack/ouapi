import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OrgUnitsService } from './org_units.service';
import { CreateOrgUnitDto } from './dto/create-org_unit.dto';
import { UpdateOrgUnitDto } from './dto/update-org_unit.dto';

@Controller('org-units')
export class OrgUnitsController {
  constructor(private readonly orgUnitsService: OrgUnitsService) {}

  @Post()
  create(@Body() createOrgUnitDto: CreateOrgUnitDto) {
    return this.orgUnitsService.create(createOrgUnitDto);
  }

  @Get()
  findAll() {
    return this.orgUnitsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.orgUnitsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOrgUnitDto: UpdateOrgUnitDto) {
    return this.orgUnitsService.update(+id, updateOrgUnitDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.orgUnitsService.remove(+id);
  }
}
