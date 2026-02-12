import { Test, TestingModule } from '@nestjs/testing';
import { AuthResolver } from './auth.resolver';
import { AuthService } from './auth.service';

describe('AuthResolver', () => {
  let resolver: AuthResolver;
  let authService: AuthService;

  const mockAuthService = {
    register: jest.fn(),
    login: jest.fn(),
    validateToken: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthResolver,
        { provide: AuthService, useValue: mockAuthService },
      ],
    }).compile();

    resolver = module.get<AuthResolver>(AuthResolver);
    authService = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });

  it('should register a user', async () => {
    const input = { name: 'John', email: 'john@example.com', password: 'pass' };
    const result = { id: 1, ...input };
    mockAuthService.register.mockResolvedValue(result);

    expect(await resolver.register(input)).toEqual(result);
    expect(mockAuthService.register).toHaveBeenCalledWith(input);
  });

  it('should login a user', async () => {
    const input = { email: 'john@example.com', password: 'pass' };
    const mockResponse = { access_token: 'token', user: { id: 1, email: input.email } };
    mockAuthService.login.mockResolvedValue(mockResponse);

    expect(await resolver.login(input)).toEqual(mockResponse);
    expect(mockAuthService.login).toHaveBeenCalledWith(input);
  });

  it('should validate token', async () => {
    const token = 'token';
    const user = { id: 1, email: 'john@example.com' };
    mockAuthService.validateToken.mockResolvedValue(user);

    expect(await resolver.validateToken(token)).toEqual(user);
    expect(mockAuthService.validateToken).toHaveBeenCalledWith(token);
  });
});
