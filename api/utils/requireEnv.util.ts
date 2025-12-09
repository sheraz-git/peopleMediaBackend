import dotenv from "dotenv";
dotenv.config({ path: ".env" });

export function requireEnv(keys: string[]) {
  const env: Record<string, string> = {};
  for (const key of keys) {
    const value = process.env[key];
    if (!value) {
      throw new Error(`Missing environment variable: ${key}`);
    }
    env[key] = value;
  }
  return env;
}
