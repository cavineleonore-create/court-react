import { boolean, integer, pgTable, serial, text } from "drizzle-orm/pg-core";

export const cats = pgTable("cats", {
  id: serial().primaryKey(),
  nom: text().notNull(),
  niveau: integer().notNull().default(0),
  image: text().notNull().default(""),
  rarete: text(),
  estCapturer: boolean("est_capturer").notNull().default(false),
});

export const users = pgTable("users", {
  id: serial().primaryKey(),
  username: text().notNull().unique(),
  // Mot de passe stocké sous forme de hash scrypt : "salt:hash" (hex)
  passwordHash: text("password_hash").notNull(),
});
