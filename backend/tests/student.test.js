
import mongoose from "mongoose";

// Connect to test database
export const connectTestDB = async () => {
    const mongoURI = process.env.MONGO_URI;

    if (!mongoURI) {
        throw new Error("MONGO_URI is missing");
    }

    await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: 10000
    });

    console.log("Test database connected");
};

// Clear collections without dropping the database
export const clearTestDB = async () => {
    const collections = mongoose.connection.collections;

    for (const key of Object.keys(collections)) {
        await collections[key].deleteMany({});
    }

    console.log("Test collections cleared");
};

// Disconnect test database
export const closeTestDB = async () => {
    await mongoose.connection.close();

    console.log("Test database disconnected");
};
