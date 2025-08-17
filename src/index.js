import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { openDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ✅ Default route
app.get("/", (req, res) => {
  res.send("CRM Backend is running...");
});

// ✅ Auth routes
app.use("/api/auth", authRoutes);

// ✅ Function to create tables
async function createTables() {
  const db = await openDB();
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      passwordHash TEXT
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      company TEXT,
      email TEXT,
      phone TEXT,
      status TEXT,
      nextFollowUp TEXT
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      leadId INTEGER,
      authorId INTEGER,
      body TEXT,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);

  console.log("✅ Tables created or already exist");
}

// ✅ Call createTables first, then start server
createTables().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error("❌ Failed to create tables:", err);
});
