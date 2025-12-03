import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./src/config/db.js";
import userRoutes from "./src/routes/userRoutes.js";
import mongoose from "mongoose";



dotenv.config();
connectDB();

async function start() {
  await connectDB();
}

const app = express();
app.use(cors());
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: "GET,POST,PUT,DELETE",
    credentials: true
  })
);


app.use("/", userRoutes);

// Test route
app.get("/api/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Test route is working!"
  });
});



app.get('/healthz', (_req, res) => res.json({ ok: true }));
// server.js (after connecting)
app.get("/debug/mongo", async (_req, res) => {
  try {
    const client = mongoose.connection.getClient();

    // Try both names you mentioned
    const db1 = client.db("sample_mflix"); // MongoDB sample dataset name
    const db2 = client.db("samplemfix");   // your original custom name (possible typo)

    const list = async (db) => {
      const cols = await db.listCollections().toArray();
      const names = cols.map(c => c.name);
      const users = db.collection("users");
      const cnt = await users.estimatedDocumentCount().catch(() => -1);
      const sample = cnt > 0 ? await users.find({}).limit(3).toArray() : [];
      return { name: db.databaseName, collections: names, usersCount: cnt, sample };
    };

    res.json({
      connectedDb: mongoose.connection.name,
      mflix: await list(db1),
      mfix: await list(db2)
    });
  } catch (e) {
    res.status(500).json({ error: e.message, stack: e.stack });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

