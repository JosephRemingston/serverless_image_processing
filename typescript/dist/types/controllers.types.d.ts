import { Request } from 'express';
import { IAuthenticatedRequest } from './middleware.types';
export interface IControllerResponse<T = any> {
    statusCode: number;
    message: string;
    data: T;
}
export interface ISignupRequest extends Request {
    body: {
        username: string;
        password: string;
        email: string;
    };
}
export interface IConfirmUserRequest extends Request {
    body: {
        username: string;
        code: string;
    };
}
export interface ISignInRequest extends Request {
    body: {
        username: string;
        password: string;
    };
}
export interface IImageUploadRequest extends Request {
    file?: Express.Multer.File;
    body: {
        resize?: boolean | string;
        width?: number | string;
        quality?: number | string;
        format?: string;
    };
}
export interface IImageProcessingResponse {
    byteArrayEncoded?: string;
    byteLength?: number;
    mimetype?: string;
    originalName?: string;
    originalByteLength?: number;
    processedByteLength?: number;
    compressionRatio?: string;
    processingOptions?: {
        resized: boolean;
        targetWidth: number | string;
        quality: number | string;
        format: string;
    };
    base64?: string;
}
export interface IAIRecognitionRequest extends IAuthenticatedRequest {
    file?: Express.Multer.File;
}
export interface IAILabel {
    Name: string;
    Confidence: number;
    Instances?: any[];
    Parents?: any[];
}
export interface IAIRecognitionResponse {
    labels: IAILabel[];
    dbId: string;
}
export interface ICognitoSignUpParams {
    ClientId: string;
    Username: string;
    Password: string;
    UserAttributes: Array<{
        Name: string;
        Value: string;
    }>;
    SecretHash: string;
}
export interface ICognitoConfirmParams {
    ClientId: string;
    ConfirmationCode: string;
    Username: string;
    SecretHash: string;
}
export interface ICognitoAuthParams {
    AuthFlow: string;
    ClientId: string;
    AuthParameters: {
        USERNAME: string;
        PASSWORD: string;
        SECRET_HASH: string;
    };
}
//# sourceMappingURL=controllers.types.d.ts.map