"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
const express_1 = __importDefault(require("express"));
const { detectLabelsFromFile } = require('../controllers/aiRecognition.controller');
const { verifyJWT } = require('../middleware/auth.middleware');
const router = express_1.default.Router();
// POST /api/rekognition/labels - Detect labels in uploaded image (requires authentication)
router.post('/labels', verifyJWT, detectLabelsFromFile);
module.exports = router;
//# sourceMappingURL=aiRecognition.routes.js.map