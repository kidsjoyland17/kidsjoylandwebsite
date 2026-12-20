/**
 * seed.js — Seeds a single admin user
 *
 * Set in .env (never hard-code credentials in source):
 *   SEED_ADMIN_NAME, SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD
 * Then run:  npm run seed
 */
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

import User from "./src/models/User.model.js";

async function main() {
  const { MONGO_URI, SEED_ADMIN_NAME, SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD } = process.env;

  if (!MONGO_URI) throw new Error("MONGO_URI is not set. Add it to your .env file.");
  if (!SEED_ADMIN_NAME || !SEED_ADMIN_EMAIL || !SEED_ADMIN_PASSWORD)
    throw new Error("Set SEED_ADMIN_NAME, SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in .env first.");
  if (SEED_ADMIN_PASSWORD.length < 8)
    throw new Error("SEED_ADMIN_PASSWORD must be at least 8 characters.");

  console.log("Connecting to MongoDB…");
  await mongoose.connect(MONGO_URI);

  const email = SEED_ADMIN_EMAIL.toLowerCase().trim();
  const existing = await User.findOne({ email });

  if (existing) {
    // Update in place (keeps _id so linked data is not orphaned)
    existing.name = SEED_ADMIN_NAME;
    existing.password = SEED_ADMIN_PASSWORD; // pre-save hook hashes it
    existing.role = "admin";
    existing.isActive = true;
    await existing.save();
    console.log(`✅ Admin "${email}" updated.`);
  } else {
    await User.create({
      name: SEED_ADMIN_NAME,
      email,
      password: SEED_ADMIN_PASSWORD,
      role: "admin",
      isActive: true,
    });
    console.log(`✅ Admin "${email}" created.`);
  }

  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error("❌ Seed failed:", err.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
