// // import mongoose from "mongoose";

// // const connectDB = async () => {
// //   try {
// //     const conn = await mongoose.connect(process.env.MONGO_URI);
// //     console.log(`MongoDB Connected: ${conn.connection.host}`);
// //   } catch (error) {
// //     console.error(`Error: ${error.message}`);
// //     process.exit(1);
// //   }
// // };

// // export default connectDB;

// // import mongoose from "mongoose";
// // import dotenv from "dotenv";

// // dotenv.config();

// // const connectDB = async () => {
// //   try {
// //     await mongoose.connect(process.env.MONGO_URI);
// //     console.log("✅ MongoDB Connected");

// //     // Define schema-less model (if you don’t have one yet)
// //     const SampleModel = mongoose.model("samplemfix", new mongoose.Schema({}, { strict: false }));

// //     // Fetch all documents
// //     const users = await SampleModel.find();
// //     console.log("Users data:", users);

// //     process.exit(); // stop after logging
// //   } catch (err) {
// //     console.error("❌ Error connecting:", err.message);
// //   }
// // };

// // export default connectDB;

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(`${process.env.MONGO_URI}/sample_mflix`);
    console.log("✅ MongoDB Connected (Atlas)");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;
// db.js
// import mongoose from "mongoose";


// export default async function connectDB() {
//   const uri = process.env.MONGODB_URI;
//   await mongoose.connect(uri, { dbName: "sample_mflix" }); // SAME as debug route
//   await mongoose.connection.asPromise();
//   console.log("✅ Connected DB:", mongoose.connection.name);
// }

// always return THIS db for all queries
export function getDb() {
  const client = mongoose.connection.getClient();
  return client.db("sample_mflix"); // EXACT same DB name
}
