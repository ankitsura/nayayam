import { MongoClient, type Db } from "mongodb";

declare global {
  var __nayayamMongoPromise: Promise<MongoClient> | undefined;
}

function getMongoUri(): string {
  const uri = process.env.MONGO_URI?.trim();
  if (!uri) {
    throw new Error("MONGO_URI environment variable is not configured.");
  }
  return uri;
}

export async function getMongoClient(): Promise<MongoClient> {
  if (!globalThis.__nayayamMongoPromise) {
    const client = new MongoClient(getMongoUri(), {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    });
    globalThis.__nayayamMongoPromise = client.connect().catch((err) => {
      globalThis.__nayayamMongoPromise = undefined;
      throw err;
    });
  }
  return globalThis.__nayayamMongoPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getMongoClient();
  // Uses database name from MONGO_URI path when specified, or falls back to "nayayam"
  const uri = getMongoUri();
  const match = uri.match(/\/([^/?]+)(?:\?|$)/);
  const dbName = match?.[1] ? match[1] : "nayayam";
  return client.db(dbName);
}
