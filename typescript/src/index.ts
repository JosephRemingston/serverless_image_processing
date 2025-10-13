import express, { Express, Request, Response } from 'express';
import bodyParser from 'body-parser';
// import AWS from 'aws-sdk';
// import jwt from 'jsonwebtoken';
// import crypto from 'crypto';
import cors from 'cors';
import { connectDB } from './utils/mongodb';
import authRouter from './routes/auth.routes';
import userRouter from './routes/user.routes';
import imageRoutes from './routes/image.routes';
import rekognitionRoutes from './routes/aiRecognition.routes';

const app: Express = express();

// CORS configuration
const corsOptions: cors.CorsOptions = {
    origin: "*"
};

app.use(cors(corsOptions));

app.use(bodyParser.json());

const PORT: number = 8000;

app.get("/", (_req: Request, res: Response) => {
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
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}).catch((err: Error) => {
    console.error('Failed to connect to MongoDB', err);
});

//export = app;