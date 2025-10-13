import AWS from 'aws-sdk';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import crypto from 'crypto';
import { Response } from 'express';
import {
  ISignupRequest,
  IConfirmUserRequest,
  ISignInRequest,
  ICognitoSignUpParams,
  ICognitoConfirmParams,
  ICognitoAuthParams
} from '../types/controllers.types';

const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const User = require('../models/user.model');

dotenv.config();

const cognito = new AWS.CognitoIdentityServiceProvider({ region: 'ap-south-1' });
const clientId = process.env.CLIENT_ID as string;
const clientSecret = process.env.CLIENT_SECRET as string;

console.log(clientId);
console.log(clientSecret);

function generateSecretHash(username: string): string {
    return crypto.createHmac('SHA256', clientSecret)
        .update(username + clientId)
        .digest('base64');
}

const signup = asyncHandler(async (req: ISignupRequest, res: Response) => {
    const { username, password, email } = req.body;
    
    const params: ICognitoSignUpParams = {
        ClientId: clientId,
        Username: username,
        Password: password,
        UserAttributes: [
            {
                Name: 'email',
                Value: email
            }
        ],
        SecretHash: generateSecretHash(username)
    };
    
    try {
        const data = await cognito.signUp(params).promise();
        return ApiResponse.success(res, 'Signup successful', data);
    } catch (error: any) {
        return ApiResponse.error(res, error.statusCode || 400, error.message || 'Signup failed', error);
    }
});

const confirmUser = asyncHandler(async (req: IConfirmUserRequest, res: Response) => {
    const { username, code } = req.body;
    
    const params: ICognitoConfirmParams = {
        ClientId: clientId,
        ConfirmationCode: code,
        Username: username,
        SecretHash: generateSecretHash(username)
    };
    
    try {
        const data = await cognito.confirmSignUp(params).promise();
        if (data) {
            const userData = {
                username: username,
                email: username,
            };

            const newUser = await User.create(userData);
            if (newUser) {
                console.log("User created successfully:", newUser);
                return ApiResponse.success(res, 'User confirmed', data);
            } else {
                return ApiResponse.error(res, 500, 'User creation failed', {});
            }
        }
    } catch (error: any) {
        return ApiResponse.error(res, error.statusCode || 400, error.message || 'Confirmation failed', error);
    }
});

const signin = asyncHandler(async (req: ISignInRequest, res: Response) => {
    const { username, password } = req.body;

    console.log('Signin attempt for username:', username);

    // Input validation
    if (!username || !password) {
        console.log('Signin failed: Missing username or password');
        return ApiResponse.error(res, 400, "Username and password are required");
    }

    try {
        // Generate secret hash
        const secretHash = generateSecretHash(username);
        console.log('Generated secret hash for authentication');

        // Cognito authentication parameters
        const params: ICognitoAuthParams = {
            AuthFlow: 'USER_PASSWORD_AUTH',
            ClientId: clientId,
            AuthParameters: {
                USERNAME: username,
                PASSWORD: password,
                SECRET_HASH: secretHash
            }
        };

        console.log('Attempting Cognito authentication...');

        // Authenticate with Cognito
        const cognitoData = await cognito.initiateAuth(params).promise();
        console.log('Cognito authentication response:', JSON.stringify(cognitoData, null, 2));
        
        if (!cognitoData || !cognitoData.AuthenticationResult) {
            console.log('Authentication failed: No authentication result from Cognito');
            return ApiResponse.error(res, 401, "Authentication failed");
        }

        // Find user in our database
        console.log('Looking up user in database...');
        const userData = await User.findOne({ email: username });
        if (!userData) {
            console.log('User not found in database for email:', username);
            return ApiResponse.error(res, 404, "User not found in database");
        }
        console.log('User found in database:', userData._id);

        // Generate JWT token with proper claims
        const token = jwt.sign(
            {
                username: username,
                userId: userData._id,
                iat: Math.floor(Date.now() / 1000),
            },
            "your-secret-key",
            {
                expiresIn: '1h',
                algorithm: 'HS256'
            }
        );

        return ApiResponse.success(res, 'Signin successful', {
            token,
            user: {
                id: userData._id,
                username: userData.username,
                email: userData.email
            },
            cognitoTokens: {
                accessToken: cognitoData.AuthenticationResult.AccessToken,
                refreshToken: cognitoData.AuthenticationResult.RefreshToken,
                expiresIn: cognitoData.AuthenticationResult.ExpiresIn
            }
        });

    } catch (error: any) {
        console.error('Signin error:', {
            code: error.code,
            message: error.message,
            stack: error.stack
        });

        // Handle specific Cognito errors
        if (error.code === 'NotAuthorizedException') {
            return ApiResponse.error(res, 401, "Invalid username or password");
        }
        if (error.code === 'UserNotConfirmedException') {
            return ApiResponse.error(res, 403, "Please confirm your user account with the code sent to your email");
        }
        if (error.code === 'PasswordResetRequiredException') {
            return ApiResponse.error(res, 403, "Password reset required. Please reset your password");
        }
        if (error.code === 'UserNotFoundException') {
            return ApiResponse.error(res, 404, "User account not found");
        }
        if (error.code === 'InvalidParameterException') {
            console.error('Invalid parameter:', error.message);
            return ApiResponse.error(res, 400, "Invalid login parameters provided");
        }

        return ApiResponse.error(
            res, 
            error.statusCode || 500,
            error.message || 'Authentication failed',
            { requestId: error.requestId }
        );
    }
});

module.exports = { signup, confirmUser, signin };