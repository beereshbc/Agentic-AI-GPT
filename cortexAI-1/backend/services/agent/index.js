import express from "express"
import "dotenv/config"
import connectDB from "./config/connectDB.js";

const port = process.env.PORT || 8003

const app = express();

await connectDB();
app.use(express.json());


app.get("/", (req, res)=>{
    res.send("Hi Beeresh, from Agent")
})

app.listen(port, ()=>{
    console.log(`Agent server is running on port ${port}`);
})