CREATE TABLE "links" (
	"link_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"short_slug" varchar(20) NOT NULL,
	"original_url" text NOT NULL,
	"access_count" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "links_short_slug_unique" UNIQUE("short_slug")
);
--> statement-breakpoint
CREATE INDEX "user_id_index" ON "links" USING btree ("user_id","created_at" desc);