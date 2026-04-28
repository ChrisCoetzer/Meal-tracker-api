import express from 'express';
import * as mealController from '../controllers/mealController.js';
import { authenticate } from '../middleware/authenticate.js';
import { validateMeal, validateMealId } from '../middleware/validateMeal.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = express.Router();

router.use(authenticate);

router.get('/', asyncHandler(mealController.getMeals));
router.post('/', validateMeal, asyncHandler(mealController.createMeal));
router.get('/:id', validateMealId, asyncHandler(mealController.getMeal));
router.put('/:id', validateMealId, validateMeal, asyncHandler(mealController.updateMeal));
router.delete('/:id', validateMealId, asyncHandler(mealController.deleteMeal));

export default router;
