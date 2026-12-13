ALTER TABLE "posts" ALTER COLUMN "description" SET DATA TYPE text USING "description"::text;--> statement-breakpoint
ALTER TABLE "posts" ALTER COLUMN "description" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "posts" ALTER COLUMN "description" DROP NOT NULL;