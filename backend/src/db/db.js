import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const url = `${process.env.DB_URL.replace(/\/+$/, "")}/${process.env.DB_NAME}?retryWrites=true&w=majority&appName=blood-donation`;

    await mongoose.connect(url);

    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;