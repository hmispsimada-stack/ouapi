import { Test, TestingModule } from '@nestjs/testing';
import { OrgUnitsController } from './org_units.controller';
import { OrgUnitsService } from './org_units.service';

describe('OrgUnitsController', () => {
  let controller: OrgUnitsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrgUnitsController],
      providers: [OrgUnitsService],
    }).compile();

    controller = module.get<OrgUnitsController>(OrgUnitsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
