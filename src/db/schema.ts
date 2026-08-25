// src/db/schema.ts
import { relations } from 'drizzle-orm';
import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

// Define 'users' table
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Define 'assets' (or saved cinematic designs) table linked to 'users'
export const savedAssets = pgTable('saved_assets', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id)
    .notNull(),
  assetId: text('asset_id').notNull(),
  name: text('name').notNull(),
  type: text('type').notNull(), // 'image' | 'video' | 'audio'
  url: text('url').notNull(),
  prompt: text('prompt'),
  lutApplied: text('lut_applied'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Relations configuration for Drizzle ORM
export const usersRelations = relations(users, ({ many }) => ({
  savedAssets: many(savedAssets),
}));

export const savedAssetsRelations = relations(savedAssets, ({ one }) => ({
  user: one(users, {
    fields: [savedAssets.userId],
    references: [users.id],
  }),
}));
