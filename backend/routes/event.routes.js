import express from "express"
import { createEvent, updateEvent, getEvents, getEventsLogs } from "../controllers/event.controller.js";

const eventRouter = express.Router();

//to create new one
eventRouter.post("/", createEvent);

//to update the existing one
eventRouter.put("/:id", updateEvent);

//to get eventlogs
eventRouter.get("/logs/:id", getEventsLogs);

//to get events user specific
eventRouter.get("/user/:id", getEvents);

export default eventRouter;