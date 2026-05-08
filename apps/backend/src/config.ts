import dotenv from "dotenv";

dotenv.config({ quiet: true });

function numberFromEnv(value: string | undefined, fallback: number): number {
  if (!value) {
    return fallback;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function listFromEnv(value: string | undefined, fallback: string[]): string[] {
  if (!value) {
    return fallback;
  }

  return value
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

export const config = {
  port: numberFromEnv(process.env.PORT, 3001),
  corsOrigins: listFromEnv(process.env.CORS_ORIGIN, ["http://localhost:3000"]),
  reportingTimezone: process.env.REPORTING_TIMEZONE ?? "Asia/Jakarta",
  mongo: {
    uri: process.env.MONGODB_URI,
    dbName: process.env.MONGODB_DB_NAME ?? "bai_farm",
    usersCollection: process.env.MONGODB_USERS_COLLECTION ?? "users",
    signupDateField: process.env.MONGODB_USER_SIGNUP_DATE_FIELD ?? "createdAt",
    lastActiveField: process.env.MONGODB_USER_LAST_ACTIVE_FIELD ?? "lastActiveAt",
    apiKeyClaimsCollection: process.env.MONGODB_API_KEY_CLAIMS_COLLECTION,
    apiKeyClaimField: process.env.MONGODB_API_KEY_CLAIM_FIELD,
  },
  northflank: {
    token: process.env.NORTHFLANK_API_TOKEN,
    baseUrl:
      process.env.NORTHFLANK_API_BASE_URL ?? "https://api.northflank.com/v1",
    projectId: process.env.NORTHFLANK_PROJECT_ID,
    serviceId: process.env.NORTHFLANK_SERVICE_ID,
    teamId: process.env.NORTHFLANK_TEAM_ID,
  },
};
