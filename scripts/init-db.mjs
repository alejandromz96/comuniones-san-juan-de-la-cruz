import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const databasePath = path.join(projectRoot, "prisma", "dev.db");
const migrationPath = path.join(
  projectRoot,
  "prisma",
  "migrations",
  "20260510120000_init",
  "migration.sql",
);

fs.mkdirSync(path.dirname(databasePath), { recursive: true });

const sql = fs.readFileSync(migrationPath, "utf8");
const database = new DatabaseSync(databasePath);

database.exec(sql);
database.close();

console.log(`SQLite inicializado en ${databasePath}`);
