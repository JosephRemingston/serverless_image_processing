"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');
/**
 * JWT verification middleware
 * Validates JWT token from Authorization header and adds user info to request
 */
const verifyJWT = asyncHandler(async (req, res, next) => {
    try {
        const token = req.headers.authorization;
        if (!token) {
            return ApiResponse.error(res, 401, "Unauthorized - No token provided");
        }
        // Remove 'Bearer ' if present
        const tokenString = token.startsWith('Bearer ') ? token.slice(7) : token;
        jsonwebtoken_1.default.verify(tokenString, 'your-secret-key', (err, decoded) => {
            if (err) {
                return ApiResponse.error(res, 403, "Invalid or expired token");
            }
            // Type assertion for the decoded payload
            req.user = decoded;
            next();
        });
    }
    catch (error) {
        next(error);
    }
});
module.exports = { verifyJWT };
//# sourceMappingURL=auth.middleware.js.map