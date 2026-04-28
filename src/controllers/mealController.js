import * as mealService from '../services/mealService.js';

export async function createMeal(req, res) {
  const meal = await mealService.createMeal(req.body, req.user);
  res.status(201).json(meal);
}

export async function getMeals(req, res) {
  const meals = await mealService.getMeals(req.user);
  res.json(meals);
}

export async function getMeal(req, res) {
  const meal = await mealService.getMeal(req.params.id, req.user);
  res.json(meal);
}

export async function updateMeal(req, res) {
  const meal = await mealService.updateMeal(req.params.id, req.body, req.user);
  res.json(meal);
}

export async function deleteMeal(req, res) {
  const meal = await mealService.deleteMeal(req.params.id, req.user);
  res.json(meal);
}
