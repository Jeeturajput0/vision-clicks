import "server-only";

import mongoose from "mongoose";

const MONGODB_URI =
  process.env.MONGODB_URI?.trim() || "mongodb://127.0.0.1:27017/vision-clicks";

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

const globalCache = globalThis as typeof globalThis & {
  __visionClicksMongoose?: MongooseCache;
};

const cached: MongooseCache =
  globalCache.__visionClicksMongoose ??
  (globalCache.__visionClicksMongoose = { conn: null, promise: null });

export async function connectToDatabase() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}
