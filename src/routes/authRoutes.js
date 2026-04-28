import express from 'express';
import * as authController from '../controllers/authController.js';
import { validateLogin, validateSignup } from '../middleware/validateAuth.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = express.Router();

router.post('/signup', validateSignup, asyncHandler(authController.signup));
router.post('/login', validateLogin, asyncHandler(authController.login));

export default router;
