import { body, param } from 'express-validator';
import { checkValidationResults } from './handleValidationErrors.js';

const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack', 'other'];

const nutritionRules = [
  body('calories')
    .isInt({ min: 0 })
    .withMessage('Calories must be a non-negative integer'),
  body('proteinG')
    .isFloat({ min: 0 })
    .withMessage('proteinG must be a non-negative number'),
  body('carbsG')
    .isFloat({ min: 0 })
    .withMessage('carbsG must be a non-negative number'),
  body('fatG').isFloat({ min: 0 }).withMessage('fatG must be a non-negative number'),
  body('fiberG')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('fiberG must be a non-negative number'),
  body('ingredients')
    .optional()
    .custom((value) => value !== null && typeof value === 'object')
    .withMessage('ingredients must be valid JSON'),
];

export const validateMealId = [
  param('id').isUUID().withMessage('Meal ID must be a valid UUID'),
  checkValidationResults,
];

export const validateMeal = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 100 })
    .withMessage('Name must be 100 characters or fewer'),
  body('mealType')
    .isIn(mealTypes)
    .withMessage(`mealType must be one of: ${mealTypes.join(', ')}`),
  ...nutritionRules,
  body('isPublic')
    .optional()
    .isBoolean()
    .withMessage('isPublic must be true or false'),
  checkValidationResults,
];
