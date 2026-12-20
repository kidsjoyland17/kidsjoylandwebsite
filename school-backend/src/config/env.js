/**
 * env.js — Environment variable validation
 * Imported by server.js BEFORE anything else.
 * Fails fast with a clear message if any required variable is missing.
 */
const REQUIRED = [
  "MONGO_URI",
  "JWT_SECRET",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
  "EMAIL_USER",
  "EMAIL_PASS",
];

const missing = REQUIRED.filter((key) => !process.env[key]);

if (missing.length > 0) {
  console.error("❌ Missing required environment variables:");
  missing.forEach((k) => console.error(`   - ${k}`));
  console.error("\n👉 Copy .env.example to .env and fill in the values.");
  process.exit(1);
}

if (process.env.JWT_SECRET.length < 32) {
  console.warn("⚠️  JWT_SECRET is shorter than 32 characters — use a long random value in production.");
}
if (process.env.NODE_ENV === "production" && !process.env.CLIENT_URL) {
  console.warn("⚠️  CLIENT_URL is not set — CORS will only allow http://localhost:5173.");
}

console.log("✅ Environment variables validated");
