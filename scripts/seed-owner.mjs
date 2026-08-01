import { promises as fs } from "fs";
import path from "path";
import { randomBytes, randomUUID, scryptSync } from "crypto";

const DATA_DIR = path.join(process.cwd(), ".data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const OWNER_EMAIL = (process.env.OWNER_EMAIL || "akylbaisabaev@gmail.com").toLowerCase();
const OWNER_NAME = "Akylbai Sabaev";

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function generatePassword() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const bytes = randomBytes(14);
  let out = "";
  for (let i = 0; i < bytes.length; i++) out += alphabet[bytes[i] % alphabet.length];
  return out;
}

async function readUsers() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(USERS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

const users = await readUsers();
const existing = users.find((u) => u.email === OWNER_EMAIL);

if (existing) {
  const newPassword = generatePassword();
  existing.passwordHash = hashPassword(newPassword);
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
  console.log("OWNER_ALREADY_EXISTED_PASSWORD_RESET");
  console.log(`EMAIL=${OWNER_EMAIL}`);
  console.log(`PASSWORD=${newPassword}`);
} else {
  const newPassword = generatePassword();
  users.push({
    id: randomUUID(),
    name: OWNER_NAME,
    email: OWNER_EMAIL,
    passwordHash: hashPassword(newPassword),
    role: "owner",
    createdAt: new Date().toISOString(),
  });
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), "utf-8");
  console.log("OWNER_CREATED");
  console.log(`EMAIL=${OWNER_EMAIL}`);
  console.log(`PASSWORD=${newPassword}`);
}
