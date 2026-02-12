import { Test, TestingModule } from '@nestjs/testing';
import { ScheduleResolver } from './schedule.resolver';
import { ScheduleService } from './schedule.service';

describe('ScheduleResolver', () => {
  let resolver: ScheduleResolver;
  let mockService: Partial<ScheduleService>;

  beforeEach(async () => {
    // Mock ScheduleService
    mockService = {
      findAll: jest.fn().mockResolvedValue([
        { id: 's1', objective: 'Checkup', doctorId: 'd1', customerId: 'c1', scheduledAt: new Date() },
      ]),
      create: jest.fn().mockResolvedValue({
        id: 's2',
        objective: 'Consultation',
        doctorId: 'd2',
        customerId: 'c2',
        scheduledAt: new Date(),
      }),
      remove: jest.fn().mockResolvedValue({
        id: 's3',
        objective: 'Follow-up',
        doctorId: 'd3',
        customerId: 'c3',
        scheduledAt: new Date(),
      }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ScheduleResolver,
        { provide: ScheduleService, useValue: mockService },
      ],
    }).compile();

    resolver = module.get<ScheduleResolver>(ScheduleResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });

  it('should return all schedules', async () => {
  const mockSchedules = [
    { id: 's1', objective: 'Checkup', doctorId: 'd1', customerId: 'c1', scheduledAt: new Date() },
  ];

  mockService.findAll = jest.fn().mockResolvedValue(mockSchedules);

  const result = await resolver.findAll({}); // kirim context
  expect(result).toEqual(mockSchedules);
  expect(mockService.findAll).toHaveBeenCalled();
});


  it('should create a schedule', async () => {
    const dto = { doctorId: 'd2', customerId: 'c2', objective: 'Consultation', scheduledAt: new Date() };
    const result = await resolver.createSchedule(dto);
    expect(result).toEqual({
      id: 's2',
      objective: 'Consultation',
      doctorId: 'd2',
      customerId: 'c2',
      scheduledAt: expect.any(Date),
    });
    expect(mockService.create).toHaveBeenCalledWith(dto);
  });

  it('should remove a schedule', async () => {
    const result = await resolver.removeSchedule('s3');
    expect(result).toEqual({
      id: 's3',
      objective: 'Follow-up',
      doctorId: 'd3',
      customerId: 'c3',
      scheduledAt: expect.any(Date),
    });
    expect(mockService.remove).toHaveBeenCalledWith('s3');
  });
});
