import fs from "node:fs";
import path from "node:path";
import mysql from "mysql2/promise";

function loadDatabaseUrl(): string {
  if (process.env.DATABASE_URL?.trim()) {
    return process.env.DATABASE_URL.trim();
  }

  const envPath = path.resolve(process.cwd(), ".env");
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, "utf8");
    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      if (line.startsWith("DATABASE_URL=")) {
        const value = line.slice("DATABASE_URL=".length).trim().replace(/^["']|["']$/g, "");
        if (value) return value;
      }
    }
  }

  throw new Error("DATABASE_URL is not set in the environment or .env file.");
}

async function main() {
  const databaseUrl = loadDatabaseUrl();
  const parsed = new URL(databaseUrl);

  const dbName = decodeURIComponent(parsed.pathname.replace(/^\//, ""));
  if (!dbName || !/^[a-zA-Z0-9_]+$/.test(dbName)) {
    throw new Error(`Invalid MySQL database name parsed from DATABASE_URL: "${dbName}"`);
  }

  const connection = await mysql.createConnection({
    host: parsed.hostname || "localhost",
    port: parsed.port ? Number(parsed.port) : 3306,
    user: decodeURIComponent(parsed.username || "root"),
    password: parsed.password ? decodeURIComponent(parsed.password) : undefined,
  });

  try {
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
    );
    await connection.query(
      `ALTER DATABASE \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
    );
    console.log(`Database "${dbName}" is ready (utf8mb4 / utf8mb4_unicode_ci).`);
  } finally {
    await connection.end();
  }
}

main().catch((error) => {
  console.error("Failed to ensure MySQL database:", error);
  process.exit(1);
});
