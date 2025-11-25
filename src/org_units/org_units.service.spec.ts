import { Test, TestingModule } from '@nestjs/testing';
import { OrgUnitsService } from './org_units.service';

describe('OrgUnitsService', () => {
  let service: OrgUnitsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [OrgUnitsService],
    }).compile();

    service = module.get<OrgUnitsService>(OrgUnitsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
