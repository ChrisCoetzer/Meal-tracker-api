import prisma from '../config/db.js';

const includeMeals = {
  meals: {
    include: {
      meal: true,
    },
  },
};

export function findManyForUser(user) {
  return prisma.dailyLog.findMany({
    where: user.role === 'admin' ? undefined : { userId: user.userId },
    include: includeMeals,
    orderBy: { date: 'desc' },
  });
}

export function findById(id) {
  return prisma.dailyLog.findUnique({
    where: { id },
    include: includeMeals,
  });
}

export function findByUserAndDate(userId, date) {
  return prisma.dailyLog.findUnique({
    where: {
      userId_date: {
        userId,
        date,
      },
    },
  });
}

export function create(data, mealLinks) {
  return prisma.dailyLog.create({
    data: {
      ...data,
      meals: {
        create: mealLinks,
      },
    },
    include: includeMeals,
  });
}

export function update(id, data, mealLinks) {
  return prisma.$transaction(async (tx) => {
    await tx.dailyLogMeal.deleteMany({ where: { logId: id } });

    return tx.dailyLog.update({
      where: { id },
      data: {
        ...data,
        meals: {
          create: mealLinks,
        },
      },
      include: includeMeals,
    });
  });
}

export function remove(id) {
  return prisma.dailyLog.delete({ where: { id } });
}
