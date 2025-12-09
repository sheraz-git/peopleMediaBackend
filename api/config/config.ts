import dotenv from "dotenv";
import { requireEnv } from "../utils/requireEnv.util";
dotenv.config({ path: ".env" });
const { DATABASE_URL, DATABASE_PASSWORD } = requireEnv(["DATABASE_URL", "DATABASE_PASSWORD"])

const nodeApp = {
    port: process.env.SERVER_PORT,
    environment: process.env.NODE_ENV,
}

const urlString = DATABASE_URL.replace("<DATABASE_PASSWORD>", DATABASE_PASSWORD)
const database = { dbOptions: {}, urlString }

const jwt = {
  secretKey: process.env.JWT_SECRET,
  expiry: process.env.JWT_EXPIRY,
};

const config = {
    jwt,
    nodeApp,
    database
}

export default config;