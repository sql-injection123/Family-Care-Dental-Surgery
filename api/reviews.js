// api/reviews.js
import { getDb } from "./_db.js";

export default async function handler(req, res) {
  try {
    const db = await getDb();
    const collection = db.collection("reviews");

    // GET REVIEWS
    if (req.method === "GET") {
      const reviews = await collection
        .find({})
        .sort({ createdAt: -1 })
        .limit(50)
        .toArray();

      return res.status(200).json(reviews);
    }

    // CREATE REVIEW
    if (req.method === "POST") {
      const { name, message, rating } = req.body || {};

      if (!name || !message) {
        return res.status(400).json({ message: "Name and review message are required." });
      }

      const parsedRating = Math.min(5, Math.max(1, Number(rating) || 5));

      const review = {
        name: String(name).trim().slice(0, 80),
        message: String(message).trim().slice(0, 600),
        rating: parsedRating,
        createdAt: new Date(),
      };

      const result = await collection.insertOne(review);

      return res.status(201).json({
        _id: result.insertedId,
        ...review,
      });
    }

    return res.status(405).json({ message: "Method not allowed" });

  } catch (error) {
    console.error("Reviews API error:", error.message || error);
    
    // For GET requests, return an empty list gracefully so the frontend does not crash
    if (req.method === "GET") {
      return res.status(200).json([]);
    }

    return res.status(500).json({
      message: "Failed to process review request.",
    });
  }
}
