import mongoose from "mongoose";

export const connectToDB = async () => {
  try {
    
    await mongoose.connect(process.env.DB_URL);
    console.log("DB connected");
  } catch (err) {
    console.log("DB connection failed. Retrying...");
    setTimeout(connectToDB, 3000);
  }
};
