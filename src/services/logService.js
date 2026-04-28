import * as logRepo from '../repositories/logRepo.js';
import { conflict, forbidden, notFound } from '../utils/errors.js';
import { getAccessibleMeals } from './mealService.js';

function toDateOnly(value) {
  return new Date(`${String(value).slice(0, 10)}T00:00:00.000Z`);
}

function summarize(mealItems) {
  return mealItems.reduce(
    (totals, item) => {
      totals.totalCalories += item.meal.calories;
      totals.totalProteinG += item.meal.proteinG;
      totals.totalCarbsG += item.meal.carbsG;
      totals.totalFatG += item.meal.fatG;
      totals.totalFiberG += item.meal.fiberG;
      return totals;
    },
    {
      totalCalories: 0,
      totalProteinG: 0,
      totalCarbsG: 0,
      totalFatG: 0,
      totalFiberG: 0,
    },
  );
}

function ensureCanAccess(log, user) {
  if (user.role !== 'admin' && log.userId !== user.userId) {
    throw forbidden('You cannot access this log');
  }
}

export function getLogs(user) {
  return logRepo.findManyForUser(user);
}

export async function getLog(id, user) {
  const log = await logRepo.findById(id);

  if (!log) {
    throw notFound('Log not found');
  }

  ensureCanAccess(log, user);
  return log;
}

export async function createLog(data, user) {
  const date = toDateOnly(data.date);
  const existingLog = await logRepo.findByUserAndDate(user.userId, date);

  if (existingLog) {
    throw conflict('A log already exists for this date');
  }

  const mealItems = await getAccessibleMeals(data.meals, user);
  const totals = summarize(mealItems);

  return logRepo.create(
    {
      date,
      notes: data.notes ?? '',
      weightKg: data.weightKg === null || data.weightKg === undefined ? null : Number(data.weightKg),
      userId: user.userId,
      ...totals,
    },
    mealItems.map((item) => ({
      mealId: item.meal.id,
    })),
  );
}

export async function updateLog(id, data, user) {
  const log = await logRepo.findById(id);

  if (!log) {
    throw notFound('Log not found');
  }

  ensureCanAccess(log, user);

  const date = toDateOnly(data.date);
  const existingLog = await logRepo.findByUserAndDate(log.userId, date);

  if (existingLog && existingLog.id !== id) {
    throw conflict('A log already exists for this date');
  }

  const mealItems = await getAccessibleMeals(data.meals, user);
  const totals = summarize(mealItems);

  return logRepo.update(
    id,
    {
      date,
      notes: data.notes ?? '',
      weightKg: data.weightKg === null || data.weightKg === undefined ? null : Number(data.weightKg),
      ...totals,
    },
    mealItems.map((item) => ({
      mealId: item.meal.id,
    })),
  );
}

export async function deleteLog(id, user) {
  const log = await logRepo.findById(id);

  if (!log) {
    throw notFound('Log not found');
  }

  ensureCanAccess(log, user);
  return logRepo.remove(id);
}
