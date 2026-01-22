import mongoose from "mongoose";

const UserProfileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    timezone: { type: String, required: true }
  },
  { timestamps: true }
);

const UserProfile = mongoose.model("UserProfile", UserProfileSchema);

export default UserProfile;
