import prisma from '../config/db.js';

const includeEntries = {
  entries: {
    include: {
      meal: true,
    },
    orderBy: [{ dayNumber: 'asc' }],
  },
};

export function findManyForUser(user) {
  return prisma.mealPlan.findMany({
    where: user.role === 'admin' ? undefined : { userId: user.userId },
    include: includeEntries,
    orderBy: { createdAt: 'desc' },
  });
}

export function findById(id) {
  return prisma.mealPlan.findUnique({
    where: { id },
    include: includeEntries,
  });
}

export function create(data, entries) {
  return prisma.mealPlan.create({
    data: {
      ...data,
      entries: {
        create: entries,
      },
    },
    include: includeEntries,
  });
}

export function update(id, data, entries) {
  return prisma.$transaction(async (tx) => {
    await tx.mealPlanEntry.deleteMany({ where: { planId: id } });

    return tx.mealPlan.update({
      where: { id },
      data: {
        ...data,
        entries: {
          create: entries,
        },
      },
      include: includeEntries,
    });
  });
}

export function remove(id) {
  return prisma.mealPlan.delete({ where: { id } });
}
