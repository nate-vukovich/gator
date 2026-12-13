ALTER TABLE "posts" ALTER COLUMN "description" SET DATA TYPE varchar(1000) USING "description"::varchar(1000);--> statement-breakpoint
ALTER TABLE "posts" ALTER COLUMN "description" SET DEFAULT '';--> statement-breakpoint
ALTER TABLE "posts" ALTER COLUMN "description" SET NOT NULL;