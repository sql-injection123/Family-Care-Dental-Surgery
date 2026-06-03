import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI;

let client = new MongoClient(uri);

export default async function handler(req, res) {

  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {

    await client.connect();

    const db = client.db("familycaredb");
    const collection = db.collection("appointments");

    const appointment = {
      ...req.body,
      createdAt: new Date(),
      status: "pending"
    };

    const result = await collection.insertOne(appointment);

    /*
    Here you can send the email notification
    using your email service (Resend, EmailJS, Nodemailer, etc)
    */

    return res.status(201).json({
      message: "Appointment saved successfully",
      _id: result.insertedId,
      ...appointment
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      message: "Failed to create appointment"
    });

  }

}