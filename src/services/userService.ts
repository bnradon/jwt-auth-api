import bcrypt from 'bcryptjs';
import type { User } from '../types/index';

const users: Map<string, User> = new Map();

export async function createUser(
  name: string,
  email: string,
  password: string
): Promise<User> {
  const existingUser = Array.from(users.values()).find(
    (user) => user.email === email
  );

  if (existingUser) {
    throw new Error('User already exists');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const id = crypto.randomUUID();

  const user: User = {
    id,
    name,
    email,
    password: hashedPassword,
  };

  users.set(id, user);
  return user;
}

export async function validateUser(
  email: string,
  password: string
): Promise<User | null> {
  const user = Array.from(users.values()).find((u) => u.email === email);

  if (!user) {
    return null;
  }

  const isValid = await bcrypt.compare(password, user.password);

  if (!isValid) {
    return null;
  }

  return user;
}

export function findUserById(userId: string): User | undefined {
  return users.get(userId);
}

export function findUserByEmail(email: string): User | undefined {
  return Array.from(users.values()).find((u) => u.email === email);
}