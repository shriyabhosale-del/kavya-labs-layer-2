import { randomUUID } from "crypto";
import fs from "fs";
import os from "os";
import path from "path";
import type { UserRole } from "@/types/next-auth";
import { hashPassword, verifyPassword } from "./password";

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  passwordHash?: string;
  role: UserRole;
  timezone: string;
  provider: "credentials" | "google";
  image?: string | null;
  createdAt: string;
}

export type SafeUser = Omit<StoredUser, "passwordHash">;

const VALID_ROLES: readonly UserRole[] = [
  "Engineering Manager",
  "Product Manager",
  "Developer",
];

declare global {
  var __kavyaUsersCache: StoredUser[] | undefined;
}

function getStorageFilePath(): string {
  const localDir = path.join(process.cwd(), ".data");
  try {
    fs.mkdirSync(localDir, { recursive: true });
    fs.accessSync(localDir, fs.constants.W_OK);
    return path.join(localDir, "users.json");
  } catch {
    return path.join(os.tmpdir(), "kavyalabs-layer2-users.json");
  }
}

function buildSeedDemoUsers(): StoredUser[] {
  return [
    {
      id: "user_demo_rohan",
      name: "Rohan Mehta",
      email: "rohan@kavyalabs.dev",
      passwordHash: hashPassword("DemoPass123!"),
      role: "Engineering Manager",
      timezone: "Asia/Kolkata",
      provider: "credentials",
      image: null,
      createdAt: "2026-12-16T09:00:00.000Z",
    },
  ];
}

function loadUsers(): StoredUser[] {
  if (globalThis.__kavyaUsersCache) {
    return globalThis.__kavyaUsersCache;
  }

  const filePath = getStorageFilePath();
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, "utf-8");
      const parsed = JSON.parse(raw) as StoredUser[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        globalThis.__kavyaUsersCache = parsed;
        return parsed;
      }
    }
  } catch {
    // Fall back to seeded in-memory users if local storage is unreadable.
  }

  const seeded = buildSeedDemoUsers();
  persistUsers(seeded);
  return seeded;
}

function persistUsers(users: StoredUser[]): void {
  globalThis.__kavyaUsersCache = users;
  const filePath = getStorageFilePath();
  try {
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2), "utf-8");
  } catch {
    // Ignore write failures on read-only serverless environments; cache retains state.
  }
}

export function normalizeRole(input?: string): UserRole {
  if (input && (VALID_ROLES as readonly string[]).includes(input)) {
    return input as UserRole;
  }
  return "Developer";
}

export function toSafeUser(user: StoredUser): SafeUser {
  const { passwordHash, ...safe } = user;
  void passwordHash;
  return safe;
}

export async function findUserByEmail(
  email: string
): Promise<StoredUser | null> {
  const normalized = email.trim().toLowerCase();
  const users = loadUsers();
  return users.find((u) => u.email.toLowerCase() === normalized) ?? null;
}

export async function findUserById(id: string): Promise<StoredUser | null> {
  const users = loadUsers();
  return users.find((u) => u.id === id) ?? null;
}

export async function createUser(input: {
  name: string;
  email: string;
  password: string;
  role?: string;
  timezone?: string;
}): Promise<SafeUser> {
  const normalizedEmail = input.email.trim().toLowerCase();
  const users = loadUsers();

  if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    throw new Error("EMAIL_EXISTS");
  }

  const newUser: StoredUser = {
    id: `user_${randomUUID()}`,
    name: input.name.trim(),
    email: normalizedEmail,
    passwordHash: hashPassword(input.password),
    role: normalizeRole(input.role),
    timezone: input.timezone?.trim() || "UTC",
    provider: "credentials",
    image: null,
    createdAt: new Date().toISOString(),
  };

  persistUsers([...users, newUser]);
  return toSafeUser(newUser);
}

export async function verifyUserCredentials(
  email: string,
  password: string
): Promise<SafeUser | null> {
  const user = await findUserByEmail(email);
  if (!user || !user.passwordHash) {
    return null;
  }

  const isValid = verifyPassword(password, user.passwordHash);
  return isValid ? toSafeUser(user) : null;
}

export async function upsertOAuthUser(input: {
  email: string;
  name?: string | null;
  image?: string | null;
}): Promise<SafeUser> {
  const normalizedEmail = input.email.trim().toLowerCase();
  const users = loadUsers();
  const existing = users.find((u) => u.email.toLowerCase() === normalizedEmail);

  if (existing) {
    const updated: StoredUser = {
      ...existing,
      name: input.name?.trim() || existing.name,
      image: input.image ?? existing.image,
    };
    persistUsers(users.map((u) => (u.id === existing.id ? updated : u)));
    return toSafeUser(updated);
  }

  const created: StoredUser = {
    id: `user_${randomUUID()}`,
    name: input.name?.trim() || normalizedEmail.split("@")[0] || "Team Member",
    email: normalizedEmail,
    role: "Developer",
    timezone: "UTC",
    provider: "google",
    image: input.image ?? null,
    createdAt: new Date().toISOString(),
  };

  persistUsers([...users, created]);
  return toSafeUser(created);
}
