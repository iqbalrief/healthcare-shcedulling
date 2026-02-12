import { Test, TestingModule } from '@nestjs/testing';
import { DoctorService } from './doctor.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';

// Mock PrismaService
const mockPrismaService = {
  doctor: {
    create: jest.fn(),
    update: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
    delete: jest.fn(),
  },
};

describe('DoctorService', () => {
  let service: DoctorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DoctorService,
        { provide: PrismaService, useValue: mockPrismaService },
      ],
    }).compile();

    service = module.get<DoctorService>(DoctorService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a doctor', async () => {
      const dto: CreateDoctorDto = { name: 'Dr. Smith' };
      mockPrismaService.doctor.create.mockResolvedValue({ id: '1', ...dto });

      const result = await service.create(dto);
      expect(result).toEqual({ id: '1', ...dto });
      expect(mockPrismaService.doctor.create).toHaveBeenCalledWith({ data: dto });
    });
  });

  describe('update', () => {
    it('should update a doctor', async () => {
      const dto: UpdateDoctorDto = { id: '1', name: 'Dr. John',};
      mockPrismaService.doctor.update.mockResolvedValue({ ...dto });

      const result = await service.update(dto);
      expect(result).toEqual({ ...dto });
      expect(mockPrismaService.doctor.update).toHaveBeenCalledWith({
        where: { id: '1' },
        data: { name: 'Dr. John', specialty: 'Neurology' },
      });
    });
  });

  describe('findAll', () => {
    it('should return all doctors', async () => {
      const doctors = [{ id: '1', name: 'Dr. Smith', specialty: 'Cardiology' }];
      mockPrismaService.doctor.findMany.mockResolvedValue(doctors);

      const result = await service.findAll();
      expect(result).toEqual(doctors);
      expect(mockPrismaService.doctor.findMany).toHaveBeenCalledWith({ skip: 0, take: 10 });
    });
  });

  describe('findOne', () => {
    it('should return a doctor by id', async () => {
      const doctor = { id: '1', name: 'Dr. Smith', specialty: 'Cardiology' };
      mockPrismaService.doctor.findUnique.mockResolvedValue(doctor);

      const result = await service.findOne('1');
      expect(result).toEqual(doctor);
      expect(mockPrismaService.doctor.findUnique).toHaveBeenCalledWith({ where: { id: '1' } });
    });
  });

  describe('remove', () => {
    it('should delete a doctor', async () => {
      const doctor = { id: '1', name: 'Dr. Smith', specialty: 'Cardiology' };
      mockPrismaService.doctor.delete.mockResolvedValue(doctor);

      const result = await service.remove('1');
      expect(result).toEqual(doctor);
      expect(mockPrismaService.doctor.delete).toHaveBeenCalledWith({ where: { id: '1' } });
    });
  });
});
