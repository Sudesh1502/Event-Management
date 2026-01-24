import Event from "../models/Event.model.js";
import EventLog from "../models/EventLog.model.js";
import { convertToUTC } from "../utils/time.utils.js";


//add new event
export const createEvent = async (req, res) => {
  const { profiles, timezone, startDate, startTime, endDate, endTime, userId } =
    req.body;

  try {
    const startUTC = convertToUTC(startDate, startTime, timezone);
    const endUTC = convertToUTC(endDate, endTime, timezone);

    if (endUTC <= startUTC) {
      return res
        .status(400)
        .json({ error: "End time cannot be set to before start time!" });
    }

    const event = await Event.create({
      profiles,
      eventTimezone: timezone,
      startTimeUTC: startUTC,
      endTimeUTC: endUTC,
      createdBy: userId,
    });

    return res.status(201).json(event);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};

//edit/upadte the existing event
export const updateEvent = async (req, res) => {
  const { profiles, timezone, startDate, startTime, endDate, endTime, userId } =
    req.body;
  const eventId = req.params.id;

  try {
    const oldEvent = await Event.findById(eventId).populate("profiles", "name");

    if (!oldEvent) {
      return res.status(404).json({ error: "Event not found" });
    }

    let updatePayload = {
      profiles,
      eventTimezone: timezone,
      updatedAtUTC: new Date(),
    };

    let newStartUTC = oldEvent.startTimeUTC;
    let newEndUTC = oldEvent.endTimeUTC;

    if (startDate && startTime) {
      newStartUTC = convertToUTC(startDate, startTime, timezone);
      updatePayload.startTimeUTC = newStartUTC;
    }

    if (endDate && endTime) {
      newEndUTC = convertToUTC(endDate, endTime, timezone);
      updatePayload.endTimeUTC = newEndUTC;
    }

    if (newEndUTC <= newStartUTC) {
      return res
        .status(400)
        .json({ error: "End time must be after start time!" });
    }

    const updatedEvent = await Event.findByIdAndUpdate(eventId, updatePayload, {
      new: true,
      runValidators: true,
    }).populate("profiles", "name");

    await EventLog.create({
      eventId,
      changedBy: userId,
      oldData: {
        profiles: oldEvent.profiles.map((p) => p.name),
        startTimeUTC: oldEvent.startTimeUTC,
        endTimeUTC: oldEvent.endTimeUTC,
        eventTimezone: oldEvent.eventTimezone,
      },
      newData: {
        profiles: updatedEvent.profiles.map((p) => p.name),
        startTimeUTC: updatedEvent.startTimeUTC,
        endTimeUTC: updatedEvent.endTimeUTC,
        eventTimezone: updatedEvent.eventTimezone,
      },
    });

    return res.status(200).json(updatedEvent);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};

//fetch events based on userProfile id
export const getEvents = async (req, res) => {
  const userId = req.params.id;

  try {
    const events = await Event.find({ profiles: userId }).populate("profiles");

    return res.status(200).json(events);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};

//fetch events to showcase the history
export const getEventsLogs = async (req, res) => {
  const eventId = req.params.id;

  try {
    const exist = await Event.find({ _id: eventId });
    if (!exist) {
      return res.status(404).json({ message: "no event found with this id!" });
    }

    const logs = await EventLog.find({ eventId })
      .sort({ updatedAtUTC: -1 })
      .populate("changedBy", "name timezone");
    return res.status(200).json(logs);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
};
