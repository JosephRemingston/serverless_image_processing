import AWS from 'aws-sdk';
import { Response } from 'express';
import { IAuthenticatedRequest } from '../types/middleware.types';

const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

const cognito = new AWS.CognitoIdentityServiceProvider({ region: 'ap-south-1' });

const getUserProfile = asyncHandler(async (req: IAuthenticatedRequest, res: Response) => {
    const params = {
        AccessToken: req.user?.username as string
    };
    
    try {
        const data = await cognito.getUser(params).promise();
        return ApiResponse.success(res, 'User profile fetched', data);
    } catch (error: any) {
        return ApiResponse.error(res, error.statusCode || 400, error.message || 'Failed to fetch user profile', error);
    }
});

module.exports = { getUserProfile };