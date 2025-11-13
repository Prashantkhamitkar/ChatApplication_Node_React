import express from "express";
import mongoose from "mongoose";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/user-routes.js";
import chatRoutes from "./routes/chat-routes.js";
import { config } from "dotenv";
// Load environment variables
config();
const app = express();
// Check if required environment variables are present
if (!process.env.MONGODB_URI) {
    console.error('❌ MONGODB_URI is not defined in environment variables');
    console.log('Current working directory:', process.cwd());
    process.exit(1);
}
if (!process.env.COOKIE_SECRET) {
    console.error('❌ COOKIE_SECRET is not defined in environment variables');
    process.exit(1);
}
console.log('✅ Environment variables loaded');
console.log('MongoDB URI:', process.env.MONGODB_URI ? 'Present' : 'Missing');
// Middlewares
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser(process.env.COOKIE_SECRET));
app.use(morgan("dev"));
// routes
app.use("/api/user", userRoutes);
app.use("/api/chat", chatRoutes);
// MongoDB connection
const connectDB = async () => {
    try {
        console.log('Connecting to MongoDB...');
        console.log('URI:', process.env.MONGODB_URI);
        await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
        });
        console.log('✅ MongoDB connected successfully!');
        const port = process.env.PORT || 5000;
        app.listen(port, () => {
            console.log(`🚀 Server started on port ${port}`);
        });
    }
    catch (error) {
        console.error('❌ MongoDB connection failed:', error);
        process.exit(1);
    }
};
// Handle MongoDB connection events
mongoose.connection.on('connected', () => {
    console.log('📊 Mongoose connected to MongoDB');
});
mongoose.connection.on('error', (err) => {
    console.error('❌ Mongoose connection error:', err);
});
// Start the application
connectDB();
//# sourceMappingURL=index.js.map