import mongoose from "mongoose";


const connectDB = async () => {
    try {
        mongoose.connection.on("connected", () => {
            console.log("AgentDB is Connected");
        },
            mongoose.connect(`${process.env.MONGODB_URI}/agenticAI-cortex-agent`)
        )
    } catch (error) {
        console.log("AgentDB connection failed", error.message);
        process.exit(1);

    }

}

export default connectDB;