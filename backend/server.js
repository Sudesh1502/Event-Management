import dotenv from "dotenv/config"
import app from "./app.js"
import { connectToDB } from "./configs/db.js"


connectToDB();

const port = process.env.PORT || 8080;

app.listen(port, ()=>{
    console.log(`server running on port ${port}`);
});