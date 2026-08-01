import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), ".data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: "owner" | "admin" | "user";
  createdAt: string;
}

export interface StoredLead {
  id: string;
  name: string;
  contact: string;
  need: string;
  createdAt: string;
  status: "new" | "in_progress" | "done";
}

async function ensureDataFile<T>(file: string, fallback: T) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(file);
  } catch {
    await fs.writeFile(file, JSON.stringify(fallback, null, 2), "utf-8");
  }
}

async function readJson<T>(file: string, fallback: T): Promise<T> {
  await ensureDataFile(file, fallback);
  const raw = await fs.readFile(file, "utf-8");
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson<T>(file: string, data: T) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(file, JSON.stringify(data, null, 2), "utf-8");
}

export async function getUsers(): Promise<StoredUser[]> {
  return readJson<StoredUser[]>(USERS_FILE, []);
}

export async function saveUsers(users: StoredUser[]) {
  await writeJson(USERS_FILE, users);
}

export async function getLeads(): Promise<StoredLead[]> {
  return readJson<StoredLead[]>(LEADS_FILE, []);
}

export async function saveLeads(leads: StoredLead[]) {
  await writeJson(LEADS_FILE, leads);
}
