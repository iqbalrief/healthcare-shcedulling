import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { UserModel } from './model/user.model';

import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { AuthResponseModel } from './model/auth.response.model';

@Resolver(() => UserModel,)
export class AuthResolver {
 constructor(private authService: AuthService) {}

  @Mutation(() => UserModel, { description: 'Register a new user and return the user object' })
  async register(@Args('input') input: RegisterDto) {
    return this.authService.register(input);
  }

  @Mutation(() => AuthResponseModel, { description: 'Login a user and return authentication response' })
async login(@Args('input') input: LoginDto) {
  const { access_token, user } = await this.authService.login(input);
  return { access_token, user };
}


  @Query(() => UserModel, { description: 'Validate a JWT token and return the associated user' })
  async validateToken(@Args('token') token: string) {
    return this.authService.validateToken(token);
  }
 
}
