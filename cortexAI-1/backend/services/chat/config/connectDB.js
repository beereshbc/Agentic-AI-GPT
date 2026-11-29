import mongoose from "mongoose";


const connectDB = async () => {
    try {
        mongoose.connection.on("connected", () => {
            console.log("ChatDB is Connected");
        },
            mongoose.connect(`${process.env.MONGODB_URI}/agenticAI-cortex-chat`)
        )
    } catch (error) {
        console.log("ChatDB connection failed", error.message);
        process.exit(1);

    }

}

export default connectDB;