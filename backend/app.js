import express from "express"
import cors from "cors"
import eventRouter from "./routes/event.routes.js";
import userRouter from "./routes/profile.routes.js";
const app = express();

app.use(cors());
app.use(express.json());

//events router
app.use("/api/events", eventRouter);

//user router
app.use("/api/profiles", userRouter);

export default app;