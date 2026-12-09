
import cors from "cors";
import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import cookieParser from "cookie-parser";
import aiRouter from "./route/aiRouter.js";

const app = express();

// Allowed frontend URLs
const allowedOrigins = [
    "https://pulsework-n92fmdykn-manova-g.vercel.app",
    "https://pulsework-izbct57h7-manova-g.vercel.app",
    "http://localhost:5173"
];

// CORS configuration
app.use(cors({
    origin: function (origin, callback) {

        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            console.log("Blocked by CORS:", origin);
            callback(new Error("Not allowed by CORS"));
        }

    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(helmet());

// API routes
app.use("/api/ai", aiRouter);
app.use("/api/students", studentRouter);

// Test API
app.get("/api/student", (req, res) => {
    res.json({
        message: "Student API routes"
    });
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running"
    });
});

// Error handler
app.use(errorHandler);

export default app;
