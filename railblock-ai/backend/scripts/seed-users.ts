/**
 * RailBlock AI - Seed script for demo user
 * DO NOT commit real passwords here in production.
 */
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import { config } from '../src/config/env';
import { User } from '../src/models/user.model';

async function seedDemoUser() {
  try {
    console.log('[Seed] Connecting to MongoDB...');
    await mongoose.connect(config.MONGODB_URI);
    console.log('[Seed] Connected.');

    const email = 'planner@railblock.local';
    const existing = await User.findOne({ email });

    if (existing) {
      console.log(`[Seed] User ${email} already exists. Skipping.`);
    } else {
      console.log('[Seed] Generating demo user...');
      const saltRounds = 10;
      // Hardcoded prototype password. In real env, read from process.env.DEMO_PASSWORD
      const passwordHash = await bcrypt.hash('SihDemo2026!', saltRounds);

      await User.create({
        email,
        username: 'Demo Planner',
        passwordHash,
        role: 'PLANNER',
        isActive: true,
      });

      await User.create({
        email: 'admin@railblock.local',
        username: 'System Admin',
        passwordHash,
        role: 'ADMIN',
        isActive: true,
      });

      console.log(`[Seed] Demo users created successfully.`);
      console.log(`Planner Login: planner@railblock.local / SihDemo2026!`);
      console.log(`Admin Login: admin@railblock.local / SihDemo2026!`);
    }
  } catch (error) {
    console.error('[Seed] Error seeding users:', error);
  } finally {
    await mongoose.disconnect();
    console.log('[Seed] Disconnected.');
  }
}

seedDemoUser();
