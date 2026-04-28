import * as mealRepo from '../repositories/mealRepo.js';
import { forbidden, notFound } from '../utils/errors.js';

function toBoolean(value, fallback = false) {
  if (value === undefined) {
    return fallback;
  }

  return value === true || value === 'true';
}

function canReadMeal(meal, user) {
  return user.role === 'admin' || meal.isPublic || meal.createdBy === user.userId;
}

function canWriteMeal(meal, user) {
  return user.role === 'admin' || meal.createdBy === user.userId;
}

export async function createMeal(data, user) {
  return mealRepo.create({
    ...data,
    calories: Number(data.calories),
    proteinG: Number(data.proteinG),
    carbsG: Number(data.carbsG),
    fatG: Number(data.fatG),
    fiberG: data.fiberG === undefined ? 0 : Number(data.fiberG),
    ingredients: data.ingredients ?? [],
    isPublic: toBoolean(data.isPublic),
    createdBy: user.userId,
  });
}

export function getMeals(user) {
  return mealRepo.findVisibleForUser(user);
}

export async function getMeal(id, user) {
  const meal = await mealRepo.findById(id);

  if (!meal) {
    throw notFound('Meal not found');
  }

  if (!canReadMeal(meal, user)) {
    throw forbidden('You cannot access this meal');
  }

  return meal;
}

export async function updateMeal(id, data, user) {
  const meal = await mealRepo.findById(id);

  if (!meal) {
    throw notFound('Meal not found');
  }

  if (!canWriteMeal(meal, user)) {
    throw forbidden('You cannot update this meal');
  }

  return mealRepo.update(id, {
    ...data,
    calories: Number(data.calories),
    proteinG: Number(data.proteinG),
    carbsG: Number(data.carbsG),
    fatG: Number(data.fatG),
    fiberG: data.fiberG === undefined ? meal.fiberG : Number(data.fiberG),
    ingredients: data.ingredients ?? meal.ingredients,
    isPublic: toBoolean(data.isPublic, meal.isPublic),
  });
}

export async function deleteMeal(id, user) {
  const meal = await mealRepo.findById(id);

  if (!meal) {
    throw notFound('Meal not found');
  }

  if (!canWriteMeal(meal, user)) {
    throw forbidden('You cannot delete this meal');
  }

  return mealRepo.remove(id);
}

export async function getAccessibleMeals(mealItems, user) {
  const items = mealItems ?? [];
  const meals = [];

  for (const item of items) {
    const meal = await getMeal(item.mealId, user);
    meals.push({ meal });
  }

  return meals;
}
