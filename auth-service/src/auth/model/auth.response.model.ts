// src/auth/model/auth-response.model.ts
import { ObjectType, Field } from '@nestjs/graphql';
import { UserModel } from './user.model';

@ObjectType({ description: 'Authentication Response Model' })
export class AuthResponseModel {
  @Field({ description: 'Access token for authentication' })
  access_token: string;

  @Field(() => UserModel  , { description: 'Authenticated user information' })
  user: UserModel;
}
