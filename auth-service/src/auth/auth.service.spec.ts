import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UnauthorizedException } from '@nestjs/common';

describe('AuthService', () => {
  let service: AuthService;
  let prisma: PrismaService;
  let jwt: JwtService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: PrismaService,
          useValue: {
            user: {
              create: jest.fn(),
              findUnique: jest.fn(),
            },
          },
        },
        {
          provide: JwtService,
          useValue: {
            sign: jest.fn(() => 'mocked_token'),
            verify: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    prisma = module.get<PrismaService>(PrismaService);
    jwt = module.get<JwtService>(JwtService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should register a user', async () => {
    const dto = { name: 'John', email: 'john@example.com', password: 'password' };
    (prisma.user.create as jest.Mock).mockResolvedValue({ id: 1, ...dto, password: 'hashed' });

    const result = await service.register(dto);

    expect(result).toEqual({ id: 1, ...dto, password: 'hashed' });
    expect(prisma.user.create).toHaveBeenCalled();
  });

  it('should login a user', async () => {
    const dto = { email: 'john@example.com', password: 'password' };
    const hashed = await bcrypt.hash(dto.password, 10);
    (prisma.user.findUnique as jest.Mock).mockResolvedValue({ id: 1, email: dto.email, password: hashed });
    
    const result = await service.login(dto);

    expect(result).toHaveProperty('access_token', 'mocked_token');
    expect(result.user.email).toBe(dto.email);
  });

  it('should return a user if token is valid', async () => {
    const token = 'validToken';
    const decoded = { userId: '123' };
    const user = { id: '123', email: 'test@example.com' };

    (jwt.verify as jest.Mock).mockReturnValue(decoded);
    (prisma.user.findUnique as jest.Mock).mockResolvedValue(user);

    const result = await service.validateToken(token);

    expect(result).toEqual(user);
    expect(jwt.verify).toHaveBeenCalledWith(token);
    expect(prisma.user.findUnique).toHaveBeenCalledWith({ where: { id: decoded.userId } });
  });

  it('should throw UnauthorizedException if token is invalid', async () => {
    (jwt.verify as jest.Mock).mockImplementation(() => { throw new Error(); });

    await expect(service.validateToken('badToken')).rejects.toThrow(UnauthorizedException);
  });

  it('should throw UnauthorizedException if user not found', async () => {
    const decoded = { userId: '123' };
    (jwt.verify as jest.Mock).mockReturnValue(decoded);
    (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);

    await expect(service.validateToken('token')).rejects.toThrow(UnauthorizedException);
  });

});
