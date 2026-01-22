import express from "express"
import { createEvent, updateEvent, getEvents } from "../controllers/event.controller.js";

const eventRouter = express.Router();

//to create new one
eventRouter.post("/", createEvent);

//to update the existing one
eventRouter.put("/:id", updateEvent);

//to get events user specific
eventRouter.get("/user/:id", getEvents);

export default eventRouter;