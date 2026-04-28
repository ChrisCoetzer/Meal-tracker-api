import prisma from '../config/db.js';

export function findByEmail(email) {
  return prisma.user.findUnique({ where: { email } });
}

export function create(data) {
  return prisma.user.create({ data });
}
