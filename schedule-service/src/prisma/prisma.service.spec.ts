import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from './prisma.service';

describe('PrismaService', () => {
  let service: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PrismaService],
    }).compile();

    service = module.get<PrismaService>(PrismaService);
  });

  it('should call $connect on init', async () => {
  const connectSpy = jest.spyOn(service, '$connect').mockResolvedValueOnce(undefined as any);
  await service.onModuleInit();
  expect(connectSpy).toHaveBeenCalled();
});

it('should call $disconnect on destroy', async () => {
  const disconnectSpy = jest.spyOn(service, '$disconnect').mockResolvedValueOnce(undefined as any);
  await service.onModuleDestroy();
  expect(disconnectSpy).toHaveBeenCalled();
});

});
