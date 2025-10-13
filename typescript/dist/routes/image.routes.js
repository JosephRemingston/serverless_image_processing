"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
const express_1 = __importDefault(require("express"));
const { convertImageToBytes, convertImageToBytesWithProcessing } = require('../controllers/image.controller');
const router = express_1.default.Router();
// POST /api/image/convert - Convert image to bytes without processing
router.post('/convert', convertImageToBytes);
// POST /api/image/convert-processed - Convert image with Jimp processing
router.post('/convert-processed', convertImageToBytesWithProcessing);
module.exports = router;
//# sourceMappingURL=image.routes.js.map