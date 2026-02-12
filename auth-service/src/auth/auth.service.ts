import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}
 async register(dto: RegisterDto) {
    const { name, email, password } = dto;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await this.prisma.user.create({
      data: { name, email, password: hashedPassword },
    });
    return user;
  }

 async login(dto: LoginDto) {
  const { email, password } = dto;
  const user = await this.prisma.user.findUnique({ where: { email } });

  if (!user) throw new UnauthorizedException('Invalid credentials');

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) throw new UnauthorizedException('Invalid credentials');

  const access_token = this.jwt.sign({ userId: user.id });

  return {
    access_token,
    user,         
  };
}

  async validateToken(token: string) {
    try {
      const decoded = this.jwt.verify(token);
      const user = await this.prisma.user.findUnique({ where: { id: decoded['userId'] } });
      if (!user) throw new UnauthorizedException();
      return user;
    } catch {
      throw new UnauthorizedException();
    }
  }
}
