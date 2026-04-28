import { body, param } from 'express-validator';
import { checkValidationResults } from './handleValidationErrors.js';

const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack', 'other'];

const entryRules = [
  body('entries')
    .optional()
    .isArray()
    .withMessage('entries must be an array'),
  body('entries.*.mealId')
    .if(body('entries').exists())
    .isUUID()
    .withMessage('Each entry mealId must be a valid UUID'),
  body('entries.*.dayNumber')
    .if(body('entries').exists())
    .isInt({ min: 1 })
    .withMessage('dayNumber must be 1 or greater'),
  body('entries.*.mealTime')
    .if(body('entries').exists())
    .isIn(mealTypes)
    .withMessage(`mealTime must be one of: ${mealTypes.join(', ')}`),
];

export const validatePlanId = [
  param('id').isUUID().withMessage('Plan ID must be a valid UUID'),
  checkValidationResults,
];

export const validatePlan = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 100 })
    .withMessage('Name must be 100 characters or fewer'),
  body('durationDays')
    .isInt({ min: 1, max: 31 })
    .withMessage('durationDays must be between 1 and 31'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('description must be 500 characters or fewer'),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be true or false'),
  ...entryRules,
  checkValidationResults,
];
