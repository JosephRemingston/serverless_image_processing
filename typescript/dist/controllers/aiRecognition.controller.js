"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const aws_sdk_1 = __importDefault(require("aws-sdk"));
const multer_1 = __importDefault(require("multer"));
const dotenv_1 = __importDefault(require("dotenv"));
const ApiResponse = require('../utils/ApiResponse');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const RekognitionResult = require('../models/aiRecognition.model');
dotenv_1.default.config();
// Configure AWS Rekognition
const rekognition = new aws_sdk_1.default.Rekognition({
    region: "ap-south-1",
    credentials: {
        accessKeyId: process.env.AWS_ACCESSKEY,
        secretAccessKey: process.env.AWS_SECRETACCESSKEY
    }
});
const upload = (0, multer_1.default)({
    storage: multer_1.default.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB limit
    fileFilter: (_req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        }
        else {
            cb(new ApiError(400, 'Only image files are allowed'), false);
        }
    }
});
// Controller: Detect Labels
const detectLabelsFromFile = asyncHandler(async (req, res) => {
    upload.single('image')(req, res, async (err) => {
        if (err)
            return ApiResponse.error(res, 400, err.message);
        if (!req.file)
            return ApiResponse.error(res, 400, 'No image file provided');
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
            const response = {
                labels: result.Labels,
                dbId: savedResult._id.toString()
            };
            return ApiResponse.success(res, 'Labels detected and saved successfully', response);
        }
        catch (error) {
            console.error('Rekognition error:', error);
            return ApiResponse.error(res, 500, 'Error detecting labels', error.message);
        }
    });
});
module.exports = { detectLabelsFromFile };
//# sourceMappingURL=aiRecognition.controller.js.map