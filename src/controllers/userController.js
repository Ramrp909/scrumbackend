
import { getDb } from "../config/db.js";

export const getUsers = async (req, res, next) => {
  try {
    const db = getDb();                 // same DB as /debug/mongo
    const col = db.collection("users"); // same collection
    const count = await col.estimatedDocumentCount();
    console.log("users count:", count); // should match debug

    const users = await col.find({}).limit(100).toArray();
    return res.status(200).json(users);
  } catch (err) {
    return next(err);
  }
};
