import express from "express"
import { createProfile, getUserProfiles } from "../controllers/userProfile.controller.js"

const userRouter = express.Router();

userRouter.post("/", createProfile);

userRouter.get("/", getUserProfiles);

export default userRouter;