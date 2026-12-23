ALTER TABLE "link_visitors" RENAME TO "visitors";--> statement-breakpoint
ALTER TABLE "visitors" RENAME CONSTRAINT "link_visitors_linkId_ip_unique" TO "visitors_linkId_ip_unique";