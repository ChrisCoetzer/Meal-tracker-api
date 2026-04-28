ALTER TABLE "users" DROP COLUMN "updated_at";

ALTER TABLE "meals"
  ADD COLUMN "ingredients" JSONB NOT NULL DEFAULT '[]',
  DROP COLUMN "updated_at";

ALTER TABLE "daily_logs"
  ADD COLUMN "notes" TEXT NOT NULL DEFAULT '',
  DROP COLUMN "updated_at";

ALTER TABLE "daily_log_meals" DROP COLUMN "servings";

ALTER TABLE "meal_plans"
  ADD COLUMN "description" TEXT NOT NULL DEFAULT '',
  DROP COLUMN "updated_at";

ALTER TABLE "meal_plan_entries" DROP COLUMN "sort_order";
