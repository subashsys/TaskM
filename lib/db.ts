import { MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };

const client = globalForMongo.mongoClient ?? new MongoClient(process.env.MONGODB_URL!);
if (process.env.NODE_ENV !== "production") globalForMongo.mongoClient = client;

export const db = client.db();