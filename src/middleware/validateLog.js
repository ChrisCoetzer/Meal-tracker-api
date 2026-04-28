import { body, param } from 'express-validator';
import { checkValidationResults } from './handleValidationErrors.js';

const mealItemRules = [
  body('meals')
    .optional()
    .isArray()
    .withMessage('meals must be an array'),
  body('meals.*.mealId')
    .if(body('meals').exists())
    .isUUID()
    .withMessage('Each mealId must be a valid UUID'),
];

export const validateLogId = [
  param('id').isUUID().withMessage('Log ID must be a valid UUID'),
  checkValidationResults,
];

export const validateLog = [
  body('date').isISO8601().withMessage('date must be an ISO date, such as 2025-03-31'),
  body('weightKg')
    .optional({ nullable: true })
    .isFloat({ min: 0 })
    .withMessage('weightKg must be a non-negative number'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('notes must be 500 characters or fewer'),
  ...mealItemRules,
  checkValidationResults,
];
