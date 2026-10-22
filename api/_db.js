// api/_db.js
import { MongoClient } from "mongodb";

let cachedClient = null;
let cachedPromise = null;

export async function getDb(dbName = "familycaredb") {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error("MONGO_URI environment variable is not set.");
  }

  if (cachedClient) {
    return cachedClient.db(dbName);
  }

  if (!cachedPromise) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });

    cachedPromise = client.connect().then((connectedClient) => {
      cachedClient = connectedClient;
      return connectedClient;
    }).catch((err) => {
      cachedPromise = null;
      throw err;
    });
  }

  const client = await cachedPromise;
  return client.db(dbName);
}
