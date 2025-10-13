import jwt from 'jsonwebtoken';
import { Response, NextFunction } from 'express';
import { IAuthenticatedRequest, IJWTPayload } from '../types/middleware.types';

const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');

/**
 * JWT verification middleware
 * Validates JWT token from Authorization header and adds user info to request
 */
const verifyJWT = asyncHandler(async (req: IAuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
        const token = req.headers.authorization;
        
        if (!token) {
            return ApiResponse.error(res, 401, "Unauthorized - No token provided");
        }

        // Remove 'Bearer ' if present
        const tokenString = token.startsWith('Bearer ') ? token.slice(7) : token;

        jwt.verify(tokenString, 'your-secret-key', (err: jwt.VerifyErrors | null, decoded: string | jwt.JwtPayload | undefined) => {
            if (err) {
                return ApiResponse.error(res, 403, "Invalid or expired token");
            }
            
            // Type assertion for the decoded payload
            req.user = decoded as IJWTPayload;
            next();
        });
    } catch (error) {
        next(error);
    }
});

module.exports = { verifyJWT };