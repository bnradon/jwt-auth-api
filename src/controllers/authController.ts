import type { Request, Response } from 'express';
import * as userService from '../services/userService';
import * as jwtService from '../services/jwtService';
import { validateRegister, validateLogin } from '../validators/authValidator';

export async function register(req: Request, res: Response) {
  const validation = validateRegister(req.body);

  if (!validation.success) {
    res.status(400).json({
      error: 'Validation failed',
      details: validation.error.issues.map((i) => i.message),
    });
    return;
  }

  const { name, email, password } = validation.data;


  
  try {
    const user = await userService.createUser(name, email, password);

    const token = jwtService.generateToken(user.id, user.email);

    res.status(201).json({
      message: 'User created successfully :) ', token,
      user: {
        id: user.id, name: user.name, email: user.email,},
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Registration failed';
    res.status(400).json({ error: message });
  }
}

export async function login(req: Request, res: Response) {
  const validation = validateLogin(req.body);

  if (!validation.success) {
    res.status(400).json({
      error: 'Validation failed',
      details: validation.error.issues.map((i) => i.message),
    });
    return;
  }

  const { email, password } = validation.data;

  const user = await userService.validateUser(email, password);

  if (!user) {
    res.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  const token = jwtService.generateToken(user.id, user.email);

  res.json({
    message: 'Login successful :) ',
    token,
    user: {id: user.id,name: user.name,email: user.email,

    },
  });
}