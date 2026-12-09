/**
 * RailBlock AI — Phase 1
 * Centralized, validated environment configuration.
 * All env var access must go through this module.
 */

import 'dotenv/config';
import { z } from 'zod';

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z
    .string()
    .default('5000')
    .transform((v) => parseInt(v, 10)),
  MONGODB_URI: z
    .string()
    .min(1)
    .default('mongodb://127.0.0.1:27017/railblock_ai'),
  APP_VERSION: z.string().default('0.1.0'),
  CORS_ORIGIN: z.string().default('*'),
  LOG_LEVEL: z.string().default('dev'),
  JWT_SECRET: z.string().default('development_fallback_secret_do_not_use_in_prod'),
  JWT_EXPIRES_IN: z.string().default('24h'),
});

const parsed = EnvSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid environment configuration:');
  console.error(parsed.error.flatten());
  process.exit(1);
}

export const config = parsed.data;
export type Config = typeof config;
