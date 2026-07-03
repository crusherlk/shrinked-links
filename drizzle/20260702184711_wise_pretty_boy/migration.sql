ALTER TABLE "test1" ADD COLUMN "userId" varchar;--> statement-breakpoint
CREATE INDEX "test1_userId_index" ON "test1" ("userId");