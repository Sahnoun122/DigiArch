import { JwtModuleOptions } from '@nestjs/jwt';

export const jwtConfig: JwtModuleOptions = {
  secret: process.env.JWT_SECRET || 'super_secret_key',
  signOptions: {
    expiresIn: 60 * 60 * 24,
  },
};
