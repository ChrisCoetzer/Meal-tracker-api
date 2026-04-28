import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import * as userRepo from '../repositories/userRepo.js';
import { conflict, unauthorized } from '../utils/errors.js';

function publicUser(user) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    createdAt: user.createdAt,
  };
}

function signToken(user) {
  return jwt.sign(
    {
      userId: user.id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: '1d' },
  );
}

export async function signup({ email, name, password, role = 'user' }) {
  const existingUser = await userRepo.findByEmail(email);

  if (existingUser) {
    throw conflict('Email is already registered');
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await userRepo.create({ email, name, passwordHash, role });

  return {
    token: signToken(user),
    user: publicUser(user),
  };
}

export async function login({ email, password }) {
  const user = await userRepo.findByEmail(email);

  if (!user) {
    throw unauthorized('Invalid email or password');
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);

  if (!passwordMatches) {
    throw unauthorized('Invalid email or password');
  }

  return {
    token: signToken(user),
    user: publicUser(user),
  };
}
