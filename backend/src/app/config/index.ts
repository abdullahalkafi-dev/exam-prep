import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(process.cwd(), '.env') });

export const config = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL || 'mongodb://127.0.0.1:27017/diploma-exam',
  jwtSecret: process.env.JWT_SECRET || 'examprep_fallback_secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '30d',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  superAdminUsername: (process.env.SUPER_ADMIN_USERNAME || 'admin').toLowerCase(),
  superAdminPassword: process.env.SUPER_ADMIN_PASSWORD || '12345678',
};
