import AWS from 'aws-sdk';
import multer from 'multer';
import dotenv from 'dotenv';
import { Response } from 'express';
import { IAIRecognitionRequest, IAIRecognitionResponse, IAILabel } from '../types/controllers.types';

const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const RekognitionResult = require('../models/aiRecognition.model');

dotenv.config();

// Configure AWS Rekognition
const rekognition = new AWS.Rekognition({ 
    region: "ap-south-1",
    credentials: {
        accessKeyId: process.env.AWS_ACCESSKEY as string,
        secretAccessKey: process.env.AWS_SECRETACCESSKEY as string
    } 
});

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB limit
    fileFilter: (_req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new ApiError(400, 'Only image files are allowed'), false);
        }
    }
});

// Controller: Detect Labels
const detectLabelsFromFile = asyncHandler(async (req: IAIRecognitionRequest, res: Response) => {
    upload.single('image')(req, res, async (err: any) => {
        if (err) return ApiResponse.error(res, 400, err.message);
        if (!req.file) return ApiResponse.error(res, 400, 'No image file provided');

        try {
            const imageBuffer = req.file.buffer;

            const params = {
                Image: { Bytes: imageBuffer },
                MaxLabels: 10,
                MinConfidence: 70
            };

            const result = await rekognition.detectLabels(params).promise();

            // Save to MongoDB
            const savedResult = await RekognitionResult.create({
                userId: req.user?.userId, // comes from JWT middleware
                labels: result.Labels,
                imageName: req.file.originalname
            });

            const response: IAIRecognitionResponse = {
                labels: result.Labels as IAILabel[],
                dbId: savedResult._id.toString()
            };

            return ApiResponse.success(res, 'Labels detected and saved successfully', response);

        } catch (error: any) {
            console.error('Rekognition error:', error);
            return ApiResponse.error(res, 500, 'Error detecting labels', error.message);
        }
    });
});

module.exports = { detectLabelsFromFile };