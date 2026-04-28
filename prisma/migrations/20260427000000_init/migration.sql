CREATE TYPE "Role" AS ENUM ('user', 'admin');
CREATE TYPE "MealType" AS ENUM ('breakfast', 'lunch', 'dinner', 'snack', 'other');

CREATE TABLE "users" (
  "id" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "password_hash" TEXT NOT NULL,
  "role" "Role" NOT NULL DEFAULT 'user',
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "meals" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "meal_type" "MealType" NOT NULL,
  "calories" INTEGER NOT NULL,
  "protein_g" DOUBLE PRECISION NOT NULL,
  "carbs_g" DOUBLE PRECISION NOT NULL,
  "fat_g" DOUBLE PRECISION NOT NULL,
  "fiber_g" DOUBLE PRECISION NOT NULL DEFAULT 0,
  "is_public" BOOLEAN NOT NULL DEFAULT false,
  "created_by" TEXT NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "meals_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "daily_logs" (
  "id" TEXT NOT NULL,
  "date" DATE NOT NULL,
  "total_calories" INTEGER NOT NULL DEFAULT 0,
  "total_protein_g" DOUBLE PRECISION NOT NULL DEFAULT 0,
  "total_carbs_g" DOUBLE PRECISION NOT NULL DEFAULT 0,
  "total_fat_g" DOUBLE PRECISION NOT NULL DEFAULT 0,
  "total_fiber_g" DOUBLE PRECISION NOT NULL DEFAULT 0,
  "weight_kg" DOUBLE PRECISION,
  "user_id" TEXT NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "daily_logs_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "daily_log_meals" (
  "id" TEXT NOT NULL,
  "log_id" TEXT NOT NULL,
  "meal_id" TEXT NOT NULL,
  "servings" DOUBLE PRECISION NOT NULL DEFAULT 1,
  CONSTRAINT "daily_log_meals_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "meal_plans" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "duration_days" INTEGER NOT NULL,
  "is_active" BOOLEAN NOT NULL DEFAULT false,
  "user_id" TEXT NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "meal_plans_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "meal_plan_entries" (
  "id" TEXT NOT NULL,
  "plan_id" TEXT NOT NULL,
  "meal_id" TEXT NOT NULL,
  "day_number" INTEGER NOT NULL,
  "meal_time" "MealType" NOT NULL,
  "sort_order" INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT "meal_plan_entries_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
CREATE INDEX "meals_created_by_idx" ON "meals"("created_by");
CREATE INDEX "daily_logs_user_id_idx" ON "daily_logs"("user_id");
CREATE UNIQUE INDEX "daily_logs_user_id_date_key" ON "daily_logs"("user_id", "date");
CREATE UNIQUE INDEX "daily_log_meals_log_id_meal_id_key" ON "daily_log_meals"("log_id", "meal_id");
CREATE INDEX "meal_plans_user_id_idx" ON "meal_plans"("user_id");
CREATE INDEX "meal_plan_entries_plan_id_idx" ON "meal_plan_entries"("plan_id");

ALTER TABLE "meals" ADD CONSTRAINT "meals_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "daily_logs" ADD CONSTRAINT "daily_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "daily_log_meals" ADD CONSTRAINT "daily_log_meals_log_id_fkey" FOREIGN KEY ("log_id") REFERENCES "daily_logs"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "daily_log_meals" ADD CONSTRAINT "daily_log_meals_meal_id_fkey" FOREIGN KEY ("meal_id") REFERENCES "meals"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "meal_plans" ADD CONSTRAINT "meal_plans_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "meal_plan_entries" ADD CONSTRAINT "meal_plan_entries_plan_id_fkey" FOREIGN KEY ("plan_id") REFERENCES "meal_plans"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "meal_plan_entries" ADD CONSTRAINT "meal_plan_entries_meal_id_fkey" FOREIGN KEY ("meal_id") REFERENCES "meals"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
