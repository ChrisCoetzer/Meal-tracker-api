import * as planRepo from '../repositories/planRepo.js';
import { badRequest, forbidden, notFound } from '../utils/errors.js';
import { getAccessibleMeals } from './mealService.js';

function toBoolean(value, fallback = false) {
  if (value === undefined) {
    return fallback;
  }

  return value === true || value === 'true';
}

function ensureCanAccess(plan, user) {
  if (user.role !== 'admin' && plan.userId !== user.userId) {
    throw forbidden('You cannot access this plan');
  }
}

async function buildEntries(entries, durationDays, user) {
  const requestedEntries = entries ?? [];
  const accessibleMeals = await getAccessibleMeals(
    requestedEntries.map((entry) => ({
      mealId: entry.mealId,
    })),
    user,
  );

  return requestedEntries.map((entry, index) => {
    if (Number(entry.dayNumber) > Number(durationDays)) {
      throw badRequest('Entry dayNumber cannot exceed durationDays');
    }

    return {
      mealId: accessibleMeals[index].meal.id,
      dayNumber: Number(entry.dayNumber),
      mealTime: entry.mealTime,
    };
  });
}

export function getPlans(user) {
  return planRepo.findManyForUser(user);
}

export async function getPlan(id, user) {
  const plan = await planRepo.findById(id);

  if (!plan) {
    throw notFound('Plan not found');
  }

  ensureCanAccess(plan, user);
  return plan;
}

export async function createPlan(data, user) {
  const entries = await buildEntries(data.entries, data.durationDays, user);

  return planRepo.create(
    {
      name: data.name,
      description: data.description ?? '',
      durationDays: Number(data.durationDays),
      isActive: toBoolean(data.isActive),
      userId: user.userId,
    },
    entries,
  );
}

export async function updatePlan(id, data, user) {
  const plan = await planRepo.findById(id);

  if (!plan) {
    throw notFound('Plan not found');
  }

  ensureCanAccess(plan, user);

  const entries = await buildEntries(data.entries, data.durationDays, user);

  return planRepo.update(
    id,
    {
      name: data.name,
      description: data.description ?? '',
      durationDays: Number(data.durationDays),
      isActive: toBoolean(data.isActive, plan.isActive),
    },
    entries,
  );
}

export async function deletePlan(id, user) {
  const plan = await planRepo.findById(id);

  if (!plan) {
    throw notFound('Plan not found');
  }

  ensureCanAccess(plan, user);
  return planRepo.remove(id);
}
