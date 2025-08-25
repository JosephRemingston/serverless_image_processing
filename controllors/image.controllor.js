const multer = require('multer');
const sharp = require('sharp');
const ApiResponse = require('../utils/ApiResponse.js');
const asyncHandler = require('../utils/asyncHandler.js');
const ApiError = require('../utils/ApiError.js');

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) cb(null, true);
        else cb(new ApiError(400, 'Only image files are allowed'), false);
    }
});
function base64ToBytes(base64) {
    const binaryString = atob(base64); // decode Base64 to binary string
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  }
// --- Convert without processing ---
const convertImageToBytes = asyncHandler(async (req, res) => {
    upload.single('image')(req, res, async (err) => {
        if (err) return ApiResponse.error(res, 400, err.message);
        if (!req.file) return ApiResponse.error(res, 400, 'No image file provided');

        try {
            const imageBuffer = req.file.buffer;
            const imageInfo = await sharp(imageBuffer).metadata();

            return ApiResponse.success(res, 'Image ready for Rekognition', {
                byteArrayEncoded : req.file.buffer.toString("base64")
            });
        } catch (error) {
            return ApiResponse.error(res, 500, 'Error processing image', error.message);
        }
    });
});

// --- Convert with optional processing ---
const convertImageToBytesWithProcessing = asyncHandler(async (req, res) => {
    upload.single('image')(req, res, async (err) => {
        if (err) return ApiResponse.error(res, 400, err.message);
        if (!req.file) return ApiResponse.error(res, 400, 'No image file provided');

        const { resize = false, width = 1024, quality = 80, format = 'jpeg' } = req.body;

        try {
            let processedBuffer = req.file.buffer;

            if (resize === 'true' || resize === true) {
                processedBuffer = await sharp(req.file.buffer)
                    .resize({ width: parseInt(width) })
                    .toFormat(format)
                    .jpeg({ quality: parseInt(quality) })
                    .toBuffer();
            }

            const originalInfo = await sharp(req.file.buffer).metadata();
            const processedInfo = await sharp(processedBuffer).metadata();

            return ApiResponse.success(res, 'Image ready for Rekognition (processed)', {
                originalByteLength: req.file.buffer.length,
                processedByteLength: processedBuffer.length,
                compressionRatio: (((req.file.buffer.length - processedBuffer.length) / req.file.buffer.length) * 100).toFixed(2),
                originalMetadata: originalInfo,
                processedMetadata: processedInfo,
                processingOptions: {
                    resized: resize === 'true' || resize === true,
                    targetWidth: width,
                    quality: quality,
                    format: format
                }
            });
        } catch (error) {
            return ApiResponse.error(res, 500, 'Error processing image', error.message);
        }
    });
});

module.exports = { convertImageToBytes, convertImageToBytesWithProcessing };