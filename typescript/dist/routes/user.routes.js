"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
const express_1 = __importDefault(require("express"));
const { getUserProfile } = require('../controllers/user.controller');
const { verifyJWT } = require('../middleware/auth.middleware');
const router = express_1.default.Router();
// GET /api/user/profile - Get authenticated user's profile
router.get('/profile', verifyJWT, getUserProfile);
module.exports = router;
//# sourceMappingURL=user.routes.js.map