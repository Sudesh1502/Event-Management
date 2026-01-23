import mongoose from "mongoose";

export const connectToDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("MongoDB connected");
  } catch (err) {
    console.log(err)
    console.log("MongoDB connection failed. Retrying...");
    setTimeout(connectToDB, 5000);
  }
};
