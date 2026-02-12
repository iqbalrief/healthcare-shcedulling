import { Test, TestingModule } from '@nestjs/testing';
import { DoctorResolver } from './doctor.resolver';
import { DoctorService } from './doctor.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';

describe('DoctorResolver', () => {
  let resolver: DoctorResolver;
  let mockService: Partial<DoctorService>;

  beforeEach(async () => {
    // Mock DoctorService
    mockService = {
      create: jest.fn().mockResolvedValue({ id: '1', name: 'Dr. Smith', specialty: 'Cardiology' }),
      update: jest.fn().mockResolvedValue({ id: '1', name: 'Dr. John', specialty: 'Neurology' }),
      findAll: jest.fn().mockResolvedValue([{ id: '1', name: 'Dr. Smith', specialty: 'Cardiology' }]),
      findOne: jest.fn().mockResolvedValue({ id: '1', name: 'Dr. Smith', specialty: 'Cardiology' }),
      remove: jest.fn().mockResolvedValue({ id: '1', name: 'Dr. Smith', specialty: 'Cardiology' }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DoctorResolver,
        { provide: DoctorService, useValue: mockService },
      ],
    }).compile();

    resolver = module.get<DoctorResolver>(DoctorResolver);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });

  it('should create a doctor', async () => {
    const dto: CreateDoctorDto = { name: 'Dr. Smith' };
    const result = await resolver.createDoctor(dto);
    expect(result).toEqual({ id: '1', name: 'Dr. Smith',});
    expect(mockService.create).toHaveBeenCalledWith(dto);
  });

  it('should update a doctor', async () => {
    const dto: UpdateDoctorDto = { id: '1', name: 'Dr. John', };
    const result = await resolver.updateDoctor(dto);
    expect(result).toEqual({ id: '1', name: 'Dr. John', specialty: 'Neurology' });
    expect(mockService.update).toHaveBeenCalledWith(dto);
  });

  it('should return all doctors', async () => {
    const result = await resolver.doctors(0, 10);
    expect(result).toEqual([{ id: '1', name: 'Dr. Smith', specialty: 'Cardiology' }]);
    expect(mockService.findAll).toHaveBeenCalledWith(0, 10);
  });

  it('should return a doctor by id', async () => {
    const result = await resolver.doctor('1');
    expect(result).toEqual({ id: '1', name: 'Dr. Smith', specialty: 'Cardiology' });
    expect(mockService.findOne).toHaveBeenCalledWith('1');
  });

  it('should delete a doctor', async () => {
    const result = await resolver.deleteDoctor('1');
    expect(result).toEqual({ id: '1', name: 'Dr. Smith', specialty: 'Cardiology' });
    expect(mockService.remove).toHaveBeenCalledWith('1');
  });
});
