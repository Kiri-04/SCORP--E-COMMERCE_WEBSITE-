import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on("connected", () => {
            console.log("DB Connected");
            console.log("URI starts with:", process.env.MONGODB_URI?.slice(0, 14));
        });
        console.log("URI check:", process.env.MONGODB_URI?.replace(/:(.*)@/, ":****@"));
        await mongoose.connect(process.env.MONGODB_URI);

    } catch (error) {
    console.log("MongoDB connection error:");
    console.log(error);
}
};

export default connectDB;