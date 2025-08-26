const multer = require('multer');
const Jimp = require('jimp');
const ApiResponse = require('../utils/ApiResponse.js');
const asyncHandler = require('../utils/asyncHandler.js');
const ApiError = require('../utils/ApiError.js');

// Multer setup (in-memory storage)
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) cb(null, true);
        else cb(new ApiError(400, 'Only image files are allowed'), false);
    }
});

// ✅ Convert image buffer to base64 (no processing)
const convertImageToBytes = asyncHandler(async (req, res) => {
    upload.single('image')(req, res, async (err) => {
        if (err) return ApiResponse.error(res, 400, err.message);
        if (!req.file) return ApiResponse.error(res, 400, 'No image file provided');

        try {
            return ApiResponse.success(res, 'Image ready for Rekognition', {
                byteArrayEncoded: req.file.buffer.toString("base64"),
                byteLength: req.file.buffer.length,
                mimetype: req.file.mimetype,
                originalName: req.file.originalname
            });
        } catch (error) {
            return ApiResponse.error(res, 500, 'Error handling image', error.message);
        }
    });
});

// ✅ Convert with Jimp processing
const convertImageToBytesWithProcessing = asyncHandler(async (req, res) => {
    upload.single('image')(req, res, async (err) => {
        if (err) return ApiResponse.error(res, 400, err.message);
        if (!req.file) return ApiResponse.error(res, 400, 'No image file provided');

        const { resize = false, width = 1024, quality = 80, format = 'jpeg' } = req.body;

        try {
            let processedBuffer;

            if (resize || format || quality) {
                // Read image from buffer
                const image = await Jimp.read(req.file.buffer);

                // Resize if requested
                if (resize) {
                    image.resize(parseInt(width), Jimp.AUTO); // keep aspect ratio
                }

                // Apply quality (JPEG only)
                if (format === 'jpeg' || format === 'jpg') {
                    image.quality(parseInt(quality));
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
            } else {
                // No processing, just return original buffer
                processedBuffer = req.file.buffer;
            }

            return ApiResponse.success(res, 'Image ready for Rekognition (processed with Jimp)', {
                originalByteLength: req.file.buffer.length,
                processedByteLength: processedBuffer.length,
                compressionRatio: ((1 - processedBuffer.length / req.file.buffer.length) * 100).toFixed(2) + '%',
                processingOptions: {
                    resized: !!resize,
                    targetWidth: width,
                    quality: quality,
                    format: format
                },
                mimetype: req.file.mimetype,
                originalName: req.file.originalname,
                base64: processedBuffer.toString("base64")
            });
        } catch (error) {
            return ApiResponse.error(res, 500, 'Error handling image', error.message);
        }
    });
});

module.exports = { convertImageToBytes, convertImageToBytesWithProcessing };