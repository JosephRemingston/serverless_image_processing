"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const multer_1 = __importDefault(require("multer"));
const Jimp = require('jimp');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
// Multer setup (in-memory storage)
const upload = (0, multer_1.default)({
    storage: multer_1.default.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
    fileFilter: (_req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        }
        else {
            cb(new ApiError(400, 'Only image files are allowed'), false);
        }
    }
});
// Convert image buffer to base64 (no processing)
const convertImageToBytes = asyncHandler(async (req, res) => {
    upload.single('image')(req, res, async (err) => {
        if (err)
            return ApiResponse.error(res, 400, err.message);
        if (!req.file)
            return ApiResponse.error(res, 400, 'No image file provided');
        try {
            const response = {
                byteArrayEncoded: req.file.buffer.toString("base64"),
                byteLength: req.file.buffer.length,
                mimetype: req.file.mimetype,
                originalName: req.file.originalname
            };
            return ApiResponse.success(res, 'Image ready for Rekognition', response);
        }
        catch (error) {
            return ApiResponse.error(res, 500, 'Error handling image', error.message);
        }
    });
});
// Convert with Jimp processing
const convertImageToBytesWithProcessing = asyncHandler(async (req, res) => {
    upload.single('image')(req, res, async (err) => {
        if (err)
            return ApiResponse.error(res, 400, err.message);
        if (!req.file)
            return ApiResponse.error(res, 400, 'No image file provided');
        const { resize = false, width = 1024, quality = 80, format = 'jpeg' } = req.body;
        try {
            let processedBuffer;
            const resizeBool = resize === true || resize === 'true';
            const widthNum = typeof width === 'string' ? parseInt(width) : width;
            const qualityNum = typeof quality === 'string' ? parseInt(quality) : quality;
            if (resizeBool || format || qualityNum !== 80) {
                // Read image from buffer
                const image = await Jimp.read(req.file.buffer);
                // Resize if requested
                if (resizeBool) {
                    image.resize(widthNum, Jimp.AUTO); // keep aspect ratio
                }
                // Apply quality (JPEG only)
                if (format === 'jpeg' || format === 'jpg') {
                    image.quality(qualityNum);
                }
                // Choose output format
                let mimeType;
                switch (format.toLowerCase()) {
                    case 'png':
                        mimeType = Jimp.MIME_PNG;
                        break;
                    case 'bmp':
                        mimeType = Jimp.MIME_BMP;
                        break;
                    case 'jpeg':
                    case 'jpg':
                    default:
                        mimeType = Jimp.MIME_JPEG;
                }
                processedBuffer = await image.getBufferAsync(mimeType);
            }
            else {
                // No processing, just return original buffer
                processedBuffer = req.file.buffer;
            }
            const response = {
                originalByteLength: req.file.buffer.length,
                processedByteLength: processedBuffer.length,
                compressionRatio: ((1 - processedBuffer.length / req.file.buffer.length) * 100).toFixed(2) + '%',
                processingOptions: {
                    resized: resizeBool,
                    targetWidth: widthNum,
                    quality: qualityNum,
                    format: format
                },
                mimetype: req.file.mimetype,
                originalName: req.file.originalname,
                base64: processedBuffer.toString("base64")
            };
            return ApiResponse.success(res, 'Image ready for Rekognition (processed with Jimp)', response);
        }
        catch (error) {
            return ApiResponse.error(res, 500, 'Error handling image', error.message);
        }
    });
});
module.exports = { convertImageToBytes, convertImageToBytesWithProcessing };
//# sourceMappingURL=image.controller.js.map