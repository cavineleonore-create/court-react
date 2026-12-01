CREATE TABLE "cats" (
	"id" serial PRIMARY KEY,
	"nom" text NOT NULL,
	"niveau" integer DEFAULT 0 NOT NULL,
	"image" text DEFAULT '' NOT NULL,
	"rarete" text,
	"est_capturer" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY,
	"username" text NOT NULL UNIQUE,
	"password_hash" text NOT NULL
);
