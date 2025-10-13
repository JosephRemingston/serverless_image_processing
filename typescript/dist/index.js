"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
// import AWS from 'aws-sdk';
// import jwt from 'jsonwebtoken';
// import crypto from 'crypto';
const cors_1 = __importDefault(require("cors"));
const connectDB = require('./utils/mongodb');
const authRouter = require('./routes/auth.routes');
const userRouter = require('./routes/user.routes');
const imageRoutes = require('./routes/image.routes');
const rekognitionRoutes = require('./routes/aiRecognition.routes');
const app = (0, express_1.default)();
// CORS configuration
const corsOptions = {
    origin: "*"
};
app.use((0, cors_1.default)(corsOptions));
app.use(body_parser_1.default.json());
const PORT = 8000;
app.get("/", (_req, res) => {
    res.json({
        message: "server"
    });
});
// Routes - commented out until we convert the route files
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/image', imageRoutes);
app.use("/api/rekognition", rekognitionRoutes);
// Connect to MongoDB before starting the server
connectDB().then(() => {
    console.log(`Server is running on port ${PORT}`);
}).catch((err) => {
    console.error('Failed to connect to MongoDB', err);
});
//export = app;
app.listen(8000, () => {
    console.log("server");
});
//# sourceMappingURL=index.js.map