CREATE TYPE "public"."actor_role" AS ENUM('Learner', 'Contributor', 'Curator', 'Synthesizer', 'Reviewer');--> statement-breakpoint
CREATE TYPE "public"."disposition_status" AS ENUM('ACCEPTED', 'ACCEPTED_MODIFIED', 'REJECTED', 'DEFERRED', 'TO_SABHA', 'EVAL', 'PARKING_LOT');--> statement-breakpoint
CREATE TYPE "public"."divergence_axis" AS ENUM('Evidence', 'Inference', 'Value');--> statement-breakpoint
CREATE TYPE "public"."edge_type" AS ENUM('SUPPORTS', 'CONTESTS_EVIDENCE', 'CONTESTS_INFERENCE', 'CONTESTS_VALUE', 'REFINES', 'SUPERSEDES', 'DUPLICATE_OF');--> statement-breakpoint
CREATE TYPE "public"."identity_tier" AS ENUM('Verified', 'ScopedAnonymous');--> statement-breakpoint
CREATE TYPE "public"."living_state" AS ENUM('Open', 'SteelmanVerified', 'Contested', 'ProvisionalSiddhanta', 'SupersededForked');--> statement-breakpoint
CREATE TYPE "public"."node_type" AS ENUM('Claim', 'Evidence', 'Reasoning', 'Purvapaksha', 'AssumptionValue', 'Synthesis', 'Forecast');--> statement-breakpoint
CREATE TYPE "public"."pramana_type" AS ENUM('Pratyaksha', 'Anumana', 'Upamana', 'Shabda');--> statement-breakpoint
CREATE TYPE "public"."round_status" AS ENUM('Open', 'CrossExam', 'Dispositions', 'SabhaReview', 'Closed');--> statement-breakpoint
CREATE TYPE "public"."sensitivity_tier" AS ENUM('Standard', 'Sensitive');--> statement-breakpoint
CREATE TYPE "public"."staging_status" AS ENUM('PendingReview', 'Approved', 'Rejected');--> statement-breakpoint
CREATE TYPE "public"."synthesis_outcome" AS ENUM('SIDDHANTA', 'SIDDHANTA_WITH_DISSENT', 'ANIRNITA', 'WITHDRAWN');--> statement-breakpoint
CREATE TYPE "public"."translation_provenance" AS ENUM('Original', 'ReviewedTranslation', 'DraftTranslation');--> statement-breakpoint
CREATE TYPE "public"."verification_status" AS ENUM('VERIFIED', 'EXISTS', 'MISMATCH', 'UNVERIFIED');--> statement-breakpoint
CREATE TABLE "actors" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"identity_tier" "identity_tier" DEFAULT 'Verified' NOT NULL,
	"display_name" text NOT NULL,
	"oidc_subject_hash" text,
	"global_steelman_rep" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "audit_log" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"sabha_id" uuid,
	"actor_id" uuid,
	"actor_tier" "identity_tier" NOT NULL,
	"action" text NOT NULL,
	"target_type" text NOT NULL,
	"target_id" text NOT NULL,
	"justification" text NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "dispositions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"round_id" uuid NOT NULL,
	"target_node_id" uuid NOT NULL,
	"status" "disposition_status" NOT NULL,
	"divergence_axis" "divergence_axis" NOT NULL,
	"safety_relevant" boolean DEFAULT false NOT NULL,
	"uttarapaksha_reply" text NOT NULL,
	"prayojana_impact" text,
	"decided_by_actor_id" uuid,
	"decided_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "edges" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"sabha_id" uuid NOT NULL,
	"source_node_id" uuid NOT NULL,
	"target_node_id" uuid NOT NULL,
	"edge_type" "edge_type" NOT NULL,
	"divergence_axis" "divergence_axis",
	"rationale" text,
	"created_by_actor_id" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "forecasts" (
	"node_id" uuid PRIMARY KEY NOT NULL,
	"probability" numeric(4, 3) NOT NULL,
	"resolution_criteria" text NOT NULL,
	"resolves_at" timestamp with time zone NOT NULL,
	"resolved_outcome" boolean,
	"brier_score" numeric(6, 4)
);
--> statement-breakpoint
CREATE TABLE "node_citations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"node_id" uuid NOT NULL,
	"source_id" uuid NOT NULL,
	"pramana_type" "pramana_type" DEFAULT 'Shabda' NOT NULL,
	"excerpt" text,
	"locator" text
);
--> statement-breakpoint
CREATE TABLE "node_revisions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"node_id" uuid NOT NULL,
	"revision_num" integer NOT NULL,
	"content_hash" text NOT NULL,
	"snapshot" jsonb NOT NULL,
	"change_reason" text NOT NULL,
	"actor_id" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "node_translations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"node_id" uuid NOT NULL,
	"lang" text NOT NULL,
	"statement" text NOT NULL,
	"provenance" "translation_provenance" DEFAULT 'DraftTranslation' NOT NULL,
	"translator_actor_id" uuid,
	"verified_by_actor_id" uuid,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "nodes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"sabha_id" uuid NOT NULL,
	"canonical_key" text NOT NULL,
	"node_type" "node_type" NOT NULL,
	"living_state" "living_state" DEFAULT 'Open' NOT NULL,
	"divergence_axis" "divergence_axis",
	"visaya_ref" text,
	"samsaya" text,
	"statement" text NOT NULL,
	"nyaya_label" text,
	"plain_label" text,
	"steelman_verified" boolean DEFAULT false NOT NULL,
	"synthesis_outcome" "synthesis_outcome",
	"has_pramana" boolean DEFAULT false NOT NULL,
	"is_practice_sandbox" boolean DEFAULT false NOT NULL,
	"superseded_by_node_id" uuid,
	"merged_into_node_id" uuid,
	"created_by_actor_id" uuid NOT NULL,
	"ai_assisted" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pramana_sources" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"sabha_id" uuid NOT NULL,
	"citation_key" text NOT NULL,
	"title_citation" text NOT NULL,
	"uri_or_doi" text,
	"source_tier" text DEFAULT 'Record' NOT NULL,
	"verification_status" "verification_status" DEFAULT 'UNVERIFIED' NOT NULL,
	"locator" text,
	"checked_by_actor_id" uuid,
	"checked_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "sabha_memberships" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"sabha_id" uuid NOT NULL,
	"actor_id" uuid NOT NULL,
	"role" "actor_role" DEFAULT 'Contributor' NOT NULL,
	"scoped_token_epoch_hash" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sabha_rounds" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"sabha_id" uuid NOT NULL,
	"round_number" integer NOT NULL,
	"status" "round_status" DEFAULT 'Open' NOT NULL,
	"opened_at" timestamp with time zone DEFAULT now() NOT NULL,
	"closed_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "sabhas" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"domain_category" text NOT NULL,
	"subdomain" text NOT NULL,
	"framing_question" text NOT NULL,
	"sensitivity_tier" "sensitivity_tier" DEFAULT 'Standard' NOT NULL,
	"primary_lang" text DEFAULT 'en' NOT NULL,
	"is_practice_enabled" boolean DEFAULT true NOT NULL,
	"steward_actor_id" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "sabhas_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "staging_submissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"sabha_id" uuid NOT NULL,
	"bundle_format" text NOT NULL,
	"raw_payload" jsonb NOT NULL,
	"submitted_by_actor_id" uuid NOT NULL,
	"is_anonymous" boolean DEFAULT false NOT NULL,
	"validation_report" jsonb NOT NULL,
	"review_status" "staging_status" DEFAULT 'PendingReview' NOT NULL,
	"reviewed_by_actor_id" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "steelman_endorsements" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"purvapaksha_node_id" uuid NOT NULL,
	"target_claim_node_id" uuid NOT NULL,
	"endorser_actor_id" uuid NOT NULL,
	"endorser_stance" text NOT NULL,
	"endorsed_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "audit_log" ADD CONSTRAINT "audit_log_sabha_id_sabhas_id_fk" FOREIGN KEY ("sabha_id") REFERENCES "public"."sabhas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "audit_log" ADD CONSTRAINT "audit_log_actor_id_actors_id_fk" FOREIGN KEY ("actor_id") REFERENCES "public"."actors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "dispositions" ADD CONSTRAINT "dispositions_round_id_sabha_rounds_id_fk" FOREIGN KEY ("round_id") REFERENCES "public"."sabha_rounds"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "dispositions" ADD CONSTRAINT "dispositions_target_node_id_nodes_id_fk" FOREIGN KEY ("target_node_id") REFERENCES "public"."nodes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "dispositions" ADD CONSTRAINT "dispositions_decided_by_actor_id_actors_id_fk" FOREIGN KEY ("decided_by_actor_id") REFERENCES "public"."actors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "edges" ADD CONSTRAINT "edges_sabha_id_sabhas_id_fk" FOREIGN KEY ("sabha_id") REFERENCES "public"."sabhas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "edges" ADD CONSTRAINT "edges_source_node_id_nodes_id_fk" FOREIGN KEY ("source_node_id") REFERENCES "public"."nodes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "edges" ADD CONSTRAINT "edges_target_node_id_nodes_id_fk" FOREIGN KEY ("target_node_id") REFERENCES "public"."nodes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "edges" ADD CONSTRAINT "edges_created_by_actor_id_actors_id_fk" FOREIGN KEY ("created_by_actor_id") REFERENCES "public"."actors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "forecasts" ADD CONSTRAINT "forecasts_node_id_nodes_id_fk" FOREIGN KEY ("node_id") REFERENCES "public"."nodes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "node_citations" ADD CONSTRAINT "node_citations_node_id_nodes_id_fk" FOREIGN KEY ("node_id") REFERENCES "public"."nodes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "node_citations" ADD CONSTRAINT "node_citations_source_id_pramana_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."pramana_sources"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "node_revisions" ADD CONSTRAINT "node_revisions_node_id_nodes_id_fk" FOREIGN KEY ("node_id") REFERENCES "public"."nodes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "node_revisions" ADD CONSTRAINT "node_revisions_actor_id_actors_id_fk" FOREIGN KEY ("actor_id") REFERENCES "public"."actors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "node_translations" ADD CONSTRAINT "node_translations_node_id_nodes_id_fk" FOREIGN KEY ("node_id") REFERENCES "public"."nodes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "node_translations" ADD CONSTRAINT "node_translations_translator_actor_id_actors_id_fk" FOREIGN KEY ("translator_actor_id") REFERENCES "public"."actors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "node_translations" ADD CONSTRAINT "node_translations_verified_by_actor_id_actors_id_fk" FOREIGN KEY ("verified_by_actor_id") REFERENCES "public"."actors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "nodes" ADD CONSTRAINT "nodes_sabha_id_sabhas_id_fk" FOREIGN KEY ("sabha_id") REFERENCES "public"."sabhas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "nodes" ADD CONSTRAINT "nodes_created_by_actor_id_actors_id_fk" FOREIGN KEY ("created_by_actor_id") REFERENCES "public"."actors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pramana_sources" ADD CONSTRAINT "pramana_sources_sabha_id_sabhas_id_fk" FOREIGN KEY ("sabha_id") REFERENCES "public"."sabhas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pramana_sources" ADD CONSTRAINT "pramana_sources_checked_by_actor_id_actors_id_fk" FOREIGN KEY ("checked_by_actor_id") REFERENCES "public"."actors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sabha_memberships" ADD CONSTRAINT "sabha_memberships_sabha_id_sabhas_id_fk" FOREIGN KEY ("sabha_id") REFERENCES "public"."sabhas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sabha_memberships" ADD CONSTRAINT "sabha_memberships_actor_id_actors_id_fk" FOREIGN KEY ("actor_id") REFERENCES "public"."actors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sabha_rounds" ADD CONSTRAINT "sabha_rounds_sabha_id_sabhas_id_fk" FOREIGN KEY ("sabha_id") REFERENCES "public"."sabhas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sabhas" ADD CONSTRAINT "sabhas_steward_actor_id_actors_id_fk" FOREIGN KEY ("steward_actor_id") REFERENCES "public"."actors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "staging_submissions" ADD CONSTRAINT "staging_submissions_sabha_id_sabhas_id_fk" FOREIGN KEY ("sabha_id") REFERENCES "public"."sabhas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "staging_submissions" ADD CONSTRAINT "staging_submissions_submitted_by_actor_id_actors_id_fk" FOREIGN KEY ("submitted_by_actor_id") REFERENCES "public"."actors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "staging_submissions" ADD CONSTRAINT "staging_submissions_reviewed_by_actor_id_actors_id_fk" FOREIGN KEY ("reviewed_by_actor_id") REFERENCES "public"."actors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "steelman_endorsements" ADD CONSTRAINT "steelman_endorsements_purvapaksha_node_id_nodes_id_fk" FOREIGN KEY ("purvapaksha_node_id") REFERENCES "public"."nodes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "steelman_endorsements" ADD CONSTRAINT "steelman_endorsements_target_claim_node_id_nodes_id_fk" FOREIGN KEY ("target_claim_node_id") REFERENCES "public"."nodes"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "steelman_endorsements" ADD CONSTRAINT "steelman_endorsements_endorser_actor_id_actors_id_fk" FOREIGN KEY ("endorser_actor_id") REFERENCES "public"."actors"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "sabha_canonical_key_idx" ON "nodes" USING btree ("sabha_id","canonical_key");