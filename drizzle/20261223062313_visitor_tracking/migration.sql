CREATE TABLE "link_visitors" (
	"id" varchar(21) PRIMARY KEY,
	"linkId" varchar(10) NOT NULL,
	"ip" varchar NOT NULL,
	"userAgent" varchar,
	"referrer" varchar,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "link_visitors_linkId_ip_unique" UNIQUE("linkId","ip")
);
--> statement-breakpoint
ALTER TABLE "test1" RENAME TO "links";--> statement-breakpoint
ALTER INDEX "test1_userId_index" RENAME TO "links_userId_index";--> statement-breakpoint
ALTER TABLE "links" DROP COLUMN "clicks";--> statement-breakpoint
ALTER TABLE "link_visitors" ADD CONSTRAINT "link_visitors_linkId_links_id_fkey" FOREIGN KEY ("linkId") REFERENCES "links"("id") ON DELETE CASCADE;