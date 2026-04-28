import bcrypt from 'bcrypt';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const ids = {
  admin: '11111111-1111-4111-8111-111111111111',
  user: '22222222-2222-4222-8222-222222222222',
  otherUser: '33333333-3333-4333-8333-333333333333',
  publicMeal: '44444444-4444-4444-8444-444444444444',
  userMeal: '55555555-5555-4555-8555-555555555555',
  otherMeal: '66666666-6666-4666-8666-666666666666',
  log: '77777777-7777-4777-8777-777777777777',
  otherLog: '88888888-8888-4888-8888-888888888888',
  plan: '99999999-9999-4999-8999-999999999999',
  otherPlan: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',
};

const isDev = !process.env.NODE_ENV || process.env.NODE_ENV === 'development';

async function resetDevelopmentData() {
  await prisma.mealPlanEntry.deleteMany();
  await prisma.mealPlan.deleteMany();
  await prisma.dailyLogMeal.deleteMany();
  await prisma.dailyLog.deleteMany();
  await prisma.meal.deleteMany();
  await prisma.user.deleteMany();
  console.log('Development: seeded tables cleared.');
}

async function createLogIfMissing(id, data) {
  const existingLog = await prisma.dailyLog.findUnique({ where: { id } });

  if (!existingLog) {
    await prisma.dailyLog.create({ data });
  }
}

async function createPlanIfMissing(id, data) {
  const existingPlan = await prisma.mealPlan.findUnique({ where: { id } });

  if (!existingPlan) {
    await prisma.mealPlan.create({ data });
  }
}

async function main() {
  if (isDev) {
    await resetDevelopmentData();
  }

  const passwordHash = await bcrypt.hash('Password123!', 12);

  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: { name: 'Admin User', passwordHash, role: 'admin' },
    create: {
      id: ids.admin,
      email: 'admin@example.com',
      name: 'Admin User',
      passwordHash,
      role: 'admin',
    },
  });

  await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: { name: 'Regular User', passwordHash, role: 'user' },
    create: {
      id: ids.user,
      email: 'user@example.com',
      name: 'Regular User',
      passwordHash,
      role: 'user',
    },
  });

  await prisma.user.upsert({
    where: { email: 'other@example.com' },
    update: { name: 'Other User', passwordHash, role: 'user' },
    create: {
      id: ids.otherUser,
      email: 'other@example.com',
      name: 'Other User',
      passwordHash,
      role: 'user',
    },
  });

  await prisma.meal.upsert({
    where: { id: ids.publicMeal },
    update: {},
    create: {
      id: ids.publicMeal,
      name: 'Turkey Avocado Wrap',
      mealType: 'lunch',
      calories: 510,
      proteinG: 38,
      carbsG: 42,
      fatG: 20,
      fiberG: 7,
      ingredients: ['turkey', 'avocado', 'whole wheat wrap', 'lettuce'],
      isPublic: true,
      createdBy: ids.admin,
    },
  });

  await prisma.meal.upsert({
    where: { id: ids.userMeal },
    update: {},
    create: {
      id: ids.userMeal,
      name: 'Greek Yogurt Bowl',
      mealType: 'breakfast',
      calories: 330,
      proteinG: 28,
      carbsG: 36,
      fatG: 8,
      fiberG: 4,
      ingredients: ['greek yogurt', 'blueberries', 'granola', 'honey'],
      isPublic: false,
      createdBy: ids.user,
    },
  });

  await prisma.meal.upsert({
    where: { id: ids.otherMeal },
    update: {},
    create: {
      id: ids.otherMeal,
      name: 'Private Salmon Dinner',
      mealType: 'dinner',
      calories: 640,
      proteinG: 52,
      carbsG: 35,
      fatG: 30,
      fiberG: 6,
      ingredients: ['salmon', 'brown rice', 'broccoli', 'olive oil'],
      isPublic: false,
      createdBy: ids.otherUser,
    },
  });

  await createLogIfMissing(ids.log, {
      id: ids.log,
      date: new Date('2025-03-31T00:00:00.000Z'),
      weightKg: 74.2,
      notes: 'Training day with two logged meals.',
      totalCalories: 840,
      totalProteinG: 66,
      totalCarbsG: 78,
      totalFatG: 28,
      totalFiberG: 11,
      userId: ids.user,
      meals: {
        create: [
          { mealId: ids.publicMeal },
          { mealId: ids.userMeal },
        ],
      },
  });

  await createLogIfMissing(ids.otherLog, {
      id: ids.otherLog,
      date: new Date('2025-03-31T00:00:00.000Z'),
      weightKg: 81.4,
      notes: 'Dinner-only sample log.',
      totalCalories: 640,
      totalProteinG: 52,
      totalCarbsG: 35,
      totalFatG: 30,
      totalFiberG: 6,
      userId: ids.otherUser,
      meals: {
        create: [{ mealId: ids.otherMeal }],
      },
  });

  await createPlanIfMissing(ids.plan, {
      id: ids.plan,
      name: 'High Protein Week',
      description: 'A simple seven-day plan focused on high-protein meals.',
      durationDays: 7,
      isActive: true,
      userId: ids.user,
      entries: {
        create: [
          { mealId: ids.userMeal, dayNumber: 1, mealTime: 'breakfast' },
          { mealId: ids.publicMeal, dayNumber: 1, mealTime: 'lunch' },
        ],
      },
  });

  await createPlanIfMissing(ids.otherPlan, {
      id: ids.otherPlan,
      name: 'Private Dinner Plan',
      description: 'A short private dinner plan for ownership checks.',
      durationDays: 3,
      isActive: false,
      userId: ids.otherUser,
      entries: {
        create: [{ mealId: ids.otherMeal, dayNumber: 1, mealTime: 'dinner' }],
      },
  });

  console.log('Seed complete');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
