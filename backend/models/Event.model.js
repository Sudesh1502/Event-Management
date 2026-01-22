import mongoose from "mongoose";

const EventSchema = new mongoose.Schema({
  profiles: [{ type: mongoose.Schema.Types.ObjectId, ref: "UserProfile" }],
  eventTimezone: { type: String, required: true },
  startTimeUTC: { type: Date, required: true },
  endTimeUTC: { type: Date, required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "UserProfile" },
  createdAtUTC: { type: Date, default: Date.now },
  updatedAtUTC: { type: Date, default: Date.now }
});

const Event = mongoose.model("Event", EventSchema);
 export default Event;
