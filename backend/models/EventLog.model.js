import mongoose from "mongoose"

const EventLogSchema = new mongoose.Schema({
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: "Event" },
  changedBy: { type: mongoose.Schema.Types.ObjectId, ref: "UserProfile" },
  oldData: Object,
  newData: Object,
  updatedAtUTC: { type: Date, default: Date.now }
});

const EventLog = mongoose.model("EventLog", EventLogSchema);

export default EventLog;
