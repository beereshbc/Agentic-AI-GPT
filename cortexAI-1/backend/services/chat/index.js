import express from "express"
import "dotenv/config"
import connectDB from "./config/connectDB.js";
import chatRouter from "./routes/chatRouter.js";

const port = process.env.PORT || 8002

const app = express();

await connectDB();
app.use(express.json());

app.use("/", chatRouter)

app.get("/", (req, res)=>{
    res.send("Hi Beeresh, from Chat")
})

app.listen(port, ()=>{
    console.log(`Chat server is running on port ${port}`);
})