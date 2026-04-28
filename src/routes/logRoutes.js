import express from 'express';
import * as logController from '../controllers/logController.js';
import { authenticate } from '../middleware/authenticate.js';
import { validateLog, validateLogId } from '../middleware/validateLog.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = express.Router();

router.use(authenticate);

router.get('/', asyncHandler(logController.getLogs));
router.post('/', validateLog, asyncHandler(logController.createLog));
router.get('/:id', validateLogId, asyncHandler(logController.getLog));
router.put('/:id', validateLogId, validateLog, asyncHandler(logController.updateLog));
router.delete('/:id', validateLogId, asyncHandler(logController.deleteLog));

export default router;
