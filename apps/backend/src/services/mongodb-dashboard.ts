import { MongoClient, ObjectId, type Document, type Filter } from "mongodb";
import { config } from "../config.js";
import { formatDashboardDate, getTodayRange } from "../date-utils.js";
import type { User, UserDashboardMetrics } from "../types.js";

let clientPromise: Promise<MongoClient> | null = null;

function hasMongoConfig(): boolean {
  return Boolean(config.mongo.uri);
}

function getClient(): Promise<MongoClient> {
  if (!config.mongo.uri) {
    throw new Error("MONGODB_URI is not configured");
  }

  clientPromise ??= new MongoClient(config.mongo.uri).connect();
  return clientPromise;
}

function asDateFilter(start: Date, end: Date): Filter<Document> {
  return { $gte: start, $lt: end };
}

function valueAsString(value: unknown): string | null {
  if (typeof value === "string" && value.trim()) {
    return value.trim();
  }

  return null;
}

function pickString(document: Document, keys: string[]): string | null {
  for (const key of keys) {
    const value = valueAsString(document[key]);
    if (value) {
      return value;
    }
  }

  return null;
}

function normalizeUser(document: Document): User {
  const email = pickString(document, ["email", "userEmail", "username"]) ?? "-";
  const name =
    pickString(document, ["name", "fullName", "displayName"]) ??
    (email.includes("@") ? email.split("@")[0] : "Unknown User");
  const signupValue = document[config.mongo.signupDateField] ?? document.createdAt;
  const lastActiveValue =
    document[config.mongo.lastActiveField] ?? document.lastActiveAt;

  return {
    id:
      document._id instanceof ObjectId
        ? document._id.toHexString()
        : String(document._id ?? email),
    email,
    name,
    signupDate: formatDashboardDate(signupValue, config.reportingTimezone),
    status: lastActiveValue || document.status === "active" ? "active" : "inactive",
  };
}

async function countApiKeyClaims(db: ReturnType<MongoClient["db"]>) {
  if (config.mongo.apiKeyClaimsCollection) {
    return db.collection(config.mongo.apiKeyClaimsCollection).countDocuments();
  }

  if (config.mongo.apiKeyClaimField) {
    return db.collection(config.mongo.usersCollection).countDocuments({
      [config.mongo.apiKeyClaimField]: { $exists: true, $nin: [null, ""] },
    });
  }

  return null;
}

export async function getUserDashboardMetrics(): Promise<UserDashboardMetrics> {
  if (!hasMongoConfig()) {
    return {
      totalUsers: 0,
      activeToday: 0,
      signupToday: 0,
      totalApiKeyClaims: null,
      recentUsers: [],
    };
  }

  const client = await getClient();
  const db = client.db(config.mongo.dbName);
  const users = db.collection(config.mongo.usersCollection);
  const { start, end } = getTodayRange(config.reportingTimezone);
  const todayFilter = asDateFilter(start, end);

  const [totalUsers, activeToday, signupToday, totalApiKeyClaims, recentUsers] =
    await Promise.all([
      users.countDocuments(),
      users.countDocuments({ [config.mongo.lastActiveField]: todayFilter }),
      users.countDocuments({ [config.mongo.signupDateField]: todayFilter }),
      countApiKeyClaims(db),
      users
        .find({})
        .sort({ [config.mongo.signupDateField]: -1, _id: -1 })
        .limit(10)
        .toArray(),
    ]);

  return {
    totalUsers,
    activeToday,
    signupToday,
    totalApiKeyClaims,
    recentUsers: recentUsers.map(normalizeUser),
  };
}
