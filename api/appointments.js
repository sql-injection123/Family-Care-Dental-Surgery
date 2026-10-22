// api/appointments.js
import { getDb } from "./_db.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { name, phone, email, service, date, time, message } = req.body || {};

  if (!name || !phone || !date) {
    return res.status(400).json({ message: "Name, phone, and preferred date are required." });
  }

  try {
    const db = await getDb();
    const collection = db.collection("appointments");

    const appointment = {
      name: String(name).trim().slice(0, 100),
      phone: String(phone).trim().slice(0, 30),
      email: email ? String(email).trim().slice(0, 100) : "",
      service: service ? String(service).trim().slice(0, 50) : "General Inquiry",
      date: String(date).trim(),
      time: time ? String(time).trim() : "",
      message: message ? String(message).trim().slice(0, 1000) : "",
      status: "pending",
      createdAt: new Date(),
    };

    const result = await collection.insertOne(appointment);

    return res.status(201).json({
      message: "Appointment saved successfully",
      _id: result.insertedId,
      ...appointment,
    });
  } catch (error) {
    console.error("Database appointment error:", error.message || error);
    return res.status(500).json({
      message: "Failed to record appointment in database.",
    });
  }
}
