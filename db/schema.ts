import { pgTable, text, integer, jsonb, timestamp, doublePrecision } from 'drizzle-orm/pg-core';
export const profiles = pgTable('customer_profiles', {
  userId: text('user_id').primaryKey(), name: text().notNull(), phone: text().notNull(),
  address: text().notNull(), area: text().notNull(), lat: doublePrecision(), lng: doublePrecision(),
});
export const orders = pgTable('orders', {
  id: text().primaryKey(), userId: text('user_id').notNull(), name: text().notNull(), phone: text().notNull(),
  address: text().notNull(), area: text().notNull(), lat: doublePrecision().notNull(), lng: doublePrecision().notNull(),
  items: jsonb().notNull(), payment: text().notNull(), subtotal: integer().notNull(),
  deliveryCharge: integer('delivery_charge').notNull(), grandTotal: integer('grand_total').notNull(),
  status: text().notNull().default('submitted'), createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
export const feedback = pgTable('order_feedback', {
  orderId: text('order_id').primaryKey().references(() => orders.id),
  userId: text('user_id').notNull(), rating: integer().notNull(), comment: text().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
