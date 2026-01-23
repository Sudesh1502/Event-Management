import Event from "../models/Event.model.js"
import EventLog from "../models/EventLog.model.js"

import { convertToUTC } from "../utils/time.utils.js"

export const createEvent = async(req, res) =>{
    console.log(req.body);
    const{
        profiles,
        timezone,
        startDate,
        startTime,
        endDate,
        endTime,
        userId
    }=req.body;

    

    try {
        const startUTC = convertToUTC(startDate, startTime, timezone);
        const endUTC = convertToUTC(endDate, endTime, timezone);

        if(endUTC <= startUTC){
            return res.status(400).json({"error":"End time cannot be set to before start time!"});
        }

        const event = await Event.create({
            profiles,
            eventTimezone:timezone,
            startTimeUTC:startUTC,
            endTimeUTC:endUTC,
            createdBy:userId,
        });

        return res.status(201).json(event);
    } catch (e) {
        console.log(e)
        return res.status(500).json({error:e.message});
    }
}

export const updateEvent = async(req, res) =>{
    const{
        profiles,
        timezone,
        startDate,
        startTime,
        endDate,
        endTime,
        userId,
    } = req.body;
    const eventId = req.params.id;

    try {
        const oldEvent = await Event.findById(eventId);

        if (!oldEvent) {
            return res.status(404).json({ error: "Event not found" });
        }

        const startUTC = convertToUTC(startDate, startTime, timezone);
        const endUTC = convertToUTC(endDate, endTime, timezone);

        if(endUTC <= startUTC){
            return res.status(400).json({"error":"End time must be after start time!"});
        }

        const updatedEvent = await Event.findByIdAndUpdate(
            eventId,
            {
                profiles,
                eventTimezone: timezone,
                startTimeUTC: startUTC,
                endTimeUTC: endUTC,
                updatedAtUTC: new Date()
            },
            { new: true, runValidators: true }
        );

        await EventLog.create({
            eventId,
            changedBy: userId,
            oldData: oldEvent,
            newData: updatedEvent
        });


        return res.status(200).json(updatedEvent);

    } catch (e) {

        return res.status(500).json({error:e.message});

    }

}

export const getEvents = async(req, res) =>{
    const userId = req.params.id;

    try {

        const events = await Event.find({profiles:userId}).populate("profiles");

        return res.status(200).json(events);

    } catch (e) {
        
        return res.status(500).json({error:e.message});

    }
}