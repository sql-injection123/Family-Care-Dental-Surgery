import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI;

let client = new MongoClient(uri);

export default async function handler(req, res) {

  await client.connect();

  const db = client.db("familycaredb");
  const collection = db.collection("reviews");

  // GET REVIEWS
  if (req.method === "GET") {

    const reviews = await collection
      .find({})
      .sort({ createdAt: -1 }) // newest first
      .toArray();

    return res.status(200).json(reviews);
  }

  // CREATE REVIEW
  if (req.method === "POST") {

    const review = {
      ...req.body,
      createdAt: new Date()
    };

    const result = await collection.insertOne(review);

    return res.status(201).json({
      _id: result.insertedId,
      ...review
    });
  }

  res.status(405).json({ message: "Method not allowed" });
}