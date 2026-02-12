import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import fetch from 'node-fetch';

interface AuthUser {
  id: number;
  email: string;
  name: string;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const ctx = context.getArgs()[2];
    const authHeader = ctx.req.headers['authorization'];
    if (!authHeader) throw new UnauthorizedException('Token missing');

    const token = authHeader.replace('Bearer ', '');

    // Panggil Auth Service untuk validasi
    const res = await fetch('http://auth-service:3001/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: `
          query ValidateToken($token: String!) {
            validateToken(token: $token) {
              id
              email
              name
            }
          }
        `,
        variables: { token },
      }),
    });

    const data = (await res.json()) as {
      data?: { validateToken?: AuthUser };
      errors?: any[];
    };

    if (!data.data?.validateToken || data.errors) {
      throw new UnauthorizedException('Invalid token');
    }

    // Simpan user di context
    ctx.req.user = data.data.validateToken;

    return true;
  }
}
