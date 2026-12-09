/**
 * RailBlock AI — Phase 1
 * Server entry point.
 */

import { createApp } from './app';
import { connectDB } from './config/database';
import { config } from './config/env';

async function main() {
  await connectDB();

  const app = createApp();

  const server = app.listen(config.PORT, () => {
    console.log(
      `[Server] RailBlock AI Phase 1 running on http://localhost:${config.PORT} (${config.NODE_ENV})`,
    );
    console.log(`[Server] Health: http://localhost:${config.PORT}/health`);
    console.log(`[Server] API:    http://localhost:${config.PORT}/api/v1`);
    console.log('[Server] NOTE: Synthetic prototype data — not live Indian Railways data.');
  });

  // Graceful shutdown
  const shutdown = async (signal: string) => {
    console.log(`\n[Server] ${signal} received — shutting down gracefully...`);
    server.close(async () => {
      const { disconnectDB } = await import('./config/database');
      await disconnectDB();
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => void shutdown('SIGTERM'));
  process.on('SIGINT', () => void shutdown('SIGINT'));
}

main().catch((err) => {
  console.error('[Server] Fatal startup error:', err);
  process.exit(1);
});
