import bcrypt from "bcryptjs";
import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import type { PublicUser, User, UserRole } from "../types/auth.types";
import { AppError } from "../utils/apiError";

const DATA_DIR = path.resolve(__dirname, "../../data");
const USERS_FILE = path.join(DATA_DIR, "users.json");

async function readUsers(): Promise<User[]> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(USERS_FILE, "utf-8");
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as User[]) : [];
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "ENOENT") {
      await fs.writeFile(USERS_FILE, "[]", "utf-8");
      return [];
    }
    throw error;
  }
}

async function writeUsers(users: User[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
}

function normalizeRole(role: string): UserRole {
  const upper = role.toUpperCase();
  if (upper === "ADMIN" || upper === "AGENT" || upper === "CUSTOMER") {
    return upper;
  }
  return "CUSTOMER";
}

export function toPublicUser(user: User): PublicUser {
  const { passwordHash: _passwordHash, ...publicUser } = user;
  return {
    ...publicUser,
    role: normalizeRole(user.role),
  };
}

export async function findUserById(id: string): Promise<User | undefined> {
  const users = await readUsers();
  return users.find((user) => user.id === id);
}

export async function getAllPublicUsers(): Promise<PublicUser[]> {
  const users = await readUsers();
  return users.map(toPublicUser);
}

export async function getAllAgents(): Promise<PublicUser[]> {
  const users = await readUsers();
  return users
    .filter((user) => normalizeRole(user.role) === "AGENT")
    .map(toPublicUser);
}

export async function createCustomer(input: {
  name: string;
  email: string;
  password: string;
}): Promise<PublicUser> {
  const normalizedEmail = input.email.trim().toLowerCase();
  const users = await readUsers();

  if (users.some((user) => user.email === normalizedEmail)) {
    throw new AppError(409, "An account with this email already exists");
  }

  const passwordHash = await bcrypt.hash(input.password, 10);
  const newUser: User = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    email: normalizedEmail,
    passwordHash,
    role: "CUSTOMER",
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  await writeUsers(users);

  return toPublicUser(newUser);
}

export async function createAgent(input: {
  name: string;
  email: string;
  password: string;
  phone: string;
  vehicle: string;
}): Promise<PublicUser> {
  const normalizedEmail = input.email.trim().toLowerCase();
  const users = await readUsers();

  if (users.some((user) => user.email === normalizedEmail)) {
    throw new AppError(409, "An account with this email already exists");
  }

  const newUser: User = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    email: normalizedEmail,
    passwordHash: await bcrypt.hash(input.password, 10),
    role: "AGENT",
    createdAt: new Date().toISOString(),
    phone: input.phone.trim(),
    vehicle: input.vehicle.trim(),
  };

  users.push(newUser);
  await writeUsers(users);

  return toPublicUser(newUser);
}

export async function verifyCredentials(
  email: string,
  password: string
): Promise<PublicUser> {
  const normalizedEmail = email.trim().toLowerCase();
  const users = await readUsers();
  const user = users.find((item) => item.email === normalizedEmail);

  if (!user) {
    throw new AppError(401, "Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    throw new AppError(401, "Invalid email or password");
  }

  return toPublicUser(user);
}
