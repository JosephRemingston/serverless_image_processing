import { Request } from 'express';
export interface IJWTPayload {
    username: string;
    userId: string;
    iat: number;
    exp?: number;
}
export interface IAuthenticatedRequest extends Request {
    user?: IJWTPayload;
}
export interface IMiddlewareError {
    statusCode: number;
    message: string;
}
//# sourceMappingURL=middleware.types.d.ts.map