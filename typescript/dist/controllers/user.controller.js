"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const aws_sdk_1 = __importDefault(require("aws-sdk"));
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const cognito = new aws_sdk_1.default.CognitoIdentityServiceProvider({ region: 'ap-south-1' });
const getUserProfile = asyncHandler(async (req, res) => {
    const params = {
        AccessToken: req.user?.username
    };
    try {
        const data = await cognito.getUser(params).promise();
        return ApiResponse.success(res, 'User profile fetched', data);
    }
    catch (error) {
        return ApiResponse.error(res, error.statusCode || 400, error.message || 'Failed to fetch user profile', error);
    }
});
module.exports = { getUserProfile };
//# sourceMappingURL=user.controller.js.map