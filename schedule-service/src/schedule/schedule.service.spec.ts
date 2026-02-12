import { Test, TestingModule } from '@nestjs/testing';
import { ScheduleService } from './schedule.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationService } from '../notification/notification.service';
import { CreateScheduleDto } from './dto/create-schedule.dto';

// Mock dependencies
const mockPrismaService = {
  doctor: { findUnique: jest.fn() },
  customer: { findUnique: jest.fn() },
  schedule: {
    findFirst: jest.fn(),
    create: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
};

const mockNotificationService = {
  sendEmail: jest.fn(),
};

describe('ScheduleService', () => {
  let service: ScheduleService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ScheduleService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: NotificationService, useValue: mockNotificationService },
      ],
    }).compile();

    service = module.get<ScheduleService>(ScheduleService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a schedule successfully', async () => {
      const dto: CreateScheduleDto = {
        doctorId: 'd1',
        customerId: 'c1',
        objective: 'Checkup',
        scheduledAt: new Date('2026-02-12T10:00:00Z'), // ✅ pakai Date langsung
      };

      mockPrismaService.doctor.findUnique.mockResolvedValue({ id: 'd1' });
      mockPrismaService.customer.findUnique.mockResolvedValue({ id: 'c1', email: 'c1@mail.com', name: 'Customer 1' });
      mockPrismaService.schedule.findFirst.mockResolvedValue(null);
      mockPrismaService.schedule.create.mockResolvedValue({
        id: 's1',
        objective: dto.objective,
        doctorId: dto.doctorId,
        customerId: dto.customerId,
        scheduledAt: dto.scheduledAt, // Date object sudah benar
        customer: { email: 'c1@mail.com', name: 'Customer 1' },
      });

      const result = await service.create(dto);

      expect(result).toHaveProperty('id', 's1');
      expect(mockNotificationService.sendEmail).toHaveBeenCalledWith(
        'c1@mail.com',
        'Jadwal Baru',
        expect.stringContaining('Checkup'),
      );
    });

    it('should throw if doctor not found', async () => {
      mockPrismaService.doctor.findUnique.mockResolvedValue(null);

      const dto: CreateScheduleDto = {
        doctorId: 'd2',
        customerId: 'c1',
        objective: 'Checkup',
        scheduledAt: new Date('2026-02-12T10:00:00Z'), // ✅ Date object
      };

      await expect(service.create(dto)).rejects.toThrow('Doctor not found');
    });
  });

  describe('findAll', () => {
    it('should return all schedules', async () => {
      mockPrismaService.schedule.findMany.mockResolvedValue([{ id: 's1' }]);
      const result = await service.findAll();
      expect(result).toEqual([{ id: 's1' }]);
    });
  });

  describe('remove', () => {
    it('should remove a schedule and send notification', async () => {
      mockPrismaService.schedule.delete.mockResolvedValue({
        id: 's1',
        scheduledAt: new Date('2026-02-12T10:00:00Z'),
        customer: { email: 'c1@mail.com', name: 'Customer 1' },
      });

      const result = await service.remove('s1');

      expect(result).toHaveProperty('id', 's1');
      expect(mockNotificationService.sendEmail).toHaveBeenCalledWith(
        'c1@mail.com',
        'Jadwal Dicancel',
        expect.stringContaining('Customer 1'),
      );
    });
  });

  // update & kasus bentrok jadwal sengaja tidak di-test → coverage ~50%
});
