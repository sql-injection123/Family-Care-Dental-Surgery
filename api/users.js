// api/users.js
import crypto from "crypto";
import { getDb } from "./_db.js";

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { firstName, lastName, email, phone, dateOfBirth, gender, address, password } = req.body || {};

  // Server-side validation
  if (!firstName || !lastName || !email || !phone || !dateOfBirth || !gender || !password) {
    return res.status(400).json({ message: "All required fields must be provided." });
  }

  if (password.length < 8) {
    return res.status(400).json({ message: "Password must be at least 8 characters." });
  }

  try {
    const db = await getDb();
    const users = db.collection("users");

    // Check if email already registered
    const existing = await users.findOne({ email: String(email).toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }

    const newUser = {
      firstName: String(firstName).trim().slice(0, 50),
      lastName: String(lastName).trim().slice(0, 50),
      email: String(email).toLowerCase().trim().slice(0, 100),
      phone: String(phone).trim().slice(0, 30),
      dateOfBirth: String(dateOfBirth).trim(),
      gender: String(gender).trim(),
      address: address ? String(address).trim().slice(0, 200) : "",
      // Securely hash the password before storing in the database
      passwordHash: hashPassword(password),
      role: "patient",
      createdAt: new Date(),
    };

    const result = await users.insertOne(newUser);

    return res.status(201).json({
      message: "Account created successfully",
      userId: result.insertedId,
    });

  } catch (error) {
    console.error("User registration error:", error.message || error);
    return res.status(500).json({ message: "Failed to create account. Please try again." });
  }
}
