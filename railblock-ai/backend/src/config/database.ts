/**
 * RailBlock AI — Phase 1
 * MongoDB connection management via Mongoose.
 */

import mongoose from 'mongoose';
import { config } from './env.js';

export async function connectDB(): Promise<void> {
  try {
    await mongoose.connect(config.MONGODB_URI);
    console.log(`[DB] Connected to MongoDB at ${config.MONGODB_URI}`);
  } catch (err) {
    console.error('[DB] Connection failed:', err);
    throw err;
  }
}

export async function disconnectDB(): Promise<void> {
  try {
    await mongoose.disconnect();
    console.log('[DB] Disconnected from MongoDB.');
  } catch (err) {
    console.error('[DB] Disconnection error:', err);
  }
}

export function getDBStatus(): 'connected' | 'disconnected' | 'connecting' | 'disconnecting' {
  const state = mongoose.connection.readyState;
  switch (state) {
    case 1:
      return 'connected';
    case 2:
      return 'connecting';
    case 3:
      return 'disconnecting';
    default:
      return 'disconnected';
  }
}
