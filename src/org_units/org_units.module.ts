import { Module } from '@nestjs/common';
import { OrgUnitsService } from './org_units.service';
import { OrgUnitsController } from './org_units.controller';

@Module({
  controllers: [OrgUnitsController],
  providers: [OrgUnitsService],
})
export class OrgUnitsModule {}
