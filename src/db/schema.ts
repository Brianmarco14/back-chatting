import { mysqlTable, serial, varchar, text, bigint, mysqlEnum, timestamp } from 'drizzle-orm/mysql-core';

export const users = mysqlTable('users', {
  id: serial('id').primaryKey(),
  username: varchar('username', { length: 50 }).notNull().unique(),
  email: varchar('email', { length: 100 }).notNull().unique(),
  password: text('password').notNull(),
});

export const servers = mysqlTable('servers', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  ownerId: bigint('owner_id', { mode: 'number', unsigned: true })
    .references(() => users.id),
});

export const channels = mysqlTable('channels', {
  id: serial('id').primaryKey(),
  serverId: bigint('server_id', { mode: 'number', unsigned: true })
    .notNull()
    .references(() => servers.id),
  name: varchar('name', { length: 50 }).notNull(),
  type: mysqlEnum('type', ['text', 'voice']).default('text'),
});

export const messages = mysqlTable('messages', {
  id: serial('id').primaryKey(),
  channelId: bigint('channel_id', { mode: 'number', unsigned: true })
    .notNull()
    .references(() => channels.id),
  userId: bigint('user_id', { mode: 'number', unsigned: true })
    .notNull()
    .references(() => users.id),
  content: text('content').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});