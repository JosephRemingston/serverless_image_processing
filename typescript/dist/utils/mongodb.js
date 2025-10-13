"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const connectDB = async () => {
    try {
        const connectionString = process.env.MONGODB_URI ||
            "mongodb+srv://ljremi:remi@cluster0.6ok7t.mongodb.net/serverless_media_processing";
        const options = {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            maxPoolSize: 10,
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
        };
        const connection = await mongoose_1.default.connect(connectionString, options);
        console.log(`MongoDB Connected: ${connection.connection.host}`);
        // Handle connection errors after initial connection
        mongoose_1.default.connection.on('error', (err) => {
            console.error('MongoDB connection error:', err);
        });
        mongoose_1.default.connection.on('disconnected', () => {
            console.warn('MongoDB disconnected. Attempting to reconnect...');
        });
        mongoose_1.default.connection.on('reconnected', () => {
            console.log('MongoDB reconnected');
        });
        // Handle process termination
        process.on('SIGINT', async () => {
            try {
                await mongoose_1.default.connection.close();
                console.log('MongoDB connection closed through app termination');
                process.exit(0);
            }
            catch (err) {
                console.error('Error while closing MongoDB connection:', err);
                process.exit(1);
            }
        });
        return connection.connection;
    }
    catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
};
module.exports = connectDB;
//# sourceMappingURL=mongodb.js.map