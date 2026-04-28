import prisma from '../config/db.js';

export function create(data) {
  return prisma.meal.create({ data });
}

export function findVisibleForUser(user) {
  if (user.role === 'admin') {
    return prisma.meal.findMany({ orderBy: { createdAt: 'desc' } });
  }

  return prisma.meal.findMany({
    where: {
      OR: [{ isPublic: true }, { createdBy: user.userId }],
    },
    orderBy: { createdAt: 'desc' },
  });
}

export function findById(id) {
  return prisma.meal.findUnique({ where: { id } });
}

export function update(id, data) {
  return prisma.meal.update({ where: { id }, data });
}

export function remove(id) {
  return prisma.meal.delete({ where: { id } });
}
