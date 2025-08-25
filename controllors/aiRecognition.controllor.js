const AWS = require('aws-sdk');
const ApiResponse = require('../utils/ApiResponse.js');
const ApiError = require('../utils/ApiError.js');
const multer = require('multer');
const asyncHandler = require('../utils/asyncHandler.js');
var dotenv = require("dotenv");
const RekognitionResult = require('../models/aiRecognition.model.js');

dotenv.config()

// Configure AWS Rekognition
const rekognition = new AWS.Rekognition({ 
    region: "ap-south-1",
    credentials:{
        accessKeyId: process.env.AWS_ACCESSKEY,
        secretAccessKey: process.env.AWS_SECRETACCESSKEY
    } 
});

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB limit
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) cb(null, true);
        else cb(new ApiError(400, 'Only image files are allowed'), false);
    }
});


// --- Controller: Detect Labels ---
const detectLabelsFromFile = asyncHandler(async (req, res) => {
    upload.single('image')(req, res, async (err) => {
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
                userId: req.user.userId, // comes from JWT middleware
                labels: result.Labels,
                imageName: req.file.originalname
            });

            return ApiResponse.success(res, 'Labels detected and saved successfully', {
                labels: result.Labels,
                dbId: savedResult._id
            });

        } catch (error) {
            console.error('Rekognition error:', error);
            return ApiResponse.error(res, 500, 'Error detecting labels', error.message);
        }
    });
});


module.exports = { detectLabelsFromFile };