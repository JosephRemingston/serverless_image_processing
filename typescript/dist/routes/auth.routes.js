"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
const express_1 = __importDefault(require("express"));
const { signup, confirmUser, signin } = require('../controllers/auth.controller');
const router = express_1.default.Router();
// POST /api/auth/signup - User registration
router.post('/signup', signup);
// POST /api/auth/confirm-user - Email confirmation
router.post('/confirm-user', confirmUser);
// POST /api/auth/signin - User login
router.post('/signin', signin);
module.exports = router;
//# sourceMappingURL=auth.routes.js.map