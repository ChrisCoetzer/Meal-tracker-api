import express from 'express';
import * as planController from '../controllers/planController.js';
import { authenticate } from '../middleware/authenticate.js';
import { validatePlan, validatePlanId } from '../middleware/validatePlan.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = express.Router();

router.use(authenticate);

router.get('/', asyncHandler(planController.getPlans));
router.post('/', validatePlan, asyncHandler(planController.createPlan));
router.get('/:id', validatePlanId, asyncHandler(planController.getPlan));
router.put('/:id', validatePlanId, validatePlan, asyncHandler(planController.updatePlan));
router.delete('/:id', validatePlanId, asyncHandler(planController.deletePlan));

export default router;
