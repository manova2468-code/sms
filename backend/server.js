
import dotenv from "dotenv";
import { createServer } from "node:http";
import { Server } from "socket.io";

dotenv.config();

import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";

const PORT = process.env.PORT || 5000;

const server = createServer(app);

// Socket.IO CORS configuration
const allowedOrigins = [
    "https://pulsework-n92fmdykn-manova-g.vercel.app",
    "https://pulsework-izbct57h7-manova-g.vercel.app",
    "http://localhost:5173"
];

const io = new Server(server, {
    cors: {
        origin: allowedOrigins,
        methods: ["GET", "POST"],
        credentials: true
    }
});

// JWT authentication
io.use(socketAuth);

// Socket connection
io.on("connection", (socket) => {

    console.log("User connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });

});

// Start backend
async function startServer() {

    try {

        await connectDB();

        server.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {

        console.error("Server startup failed:", error);

        process.exit(1);

    }
}

startServer();
