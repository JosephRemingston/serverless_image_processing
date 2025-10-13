import { Response } from 'express';
export interface IApiResponse<T = any> {
    statusCode: number;
    message: string;
    data: T;
}
export interface IErrorResponse {
    statusCode: number;
    message: string;
    cause?: string[];
    error?: any;
    icon?: string;
    problem?: string;
}
export interface IApiError extends Error {
    statusCode: number;
    message: string;
    stack?: string;
}
export interface IConnectionOptions {
    useNewUrlParser?: boolean;
    useUnifiedTopology?: boolean;
    maxPoolSize?: number;
    serverSelectionTimeoutMS?: number;
    socketTimeoutMS?: number;
}
export interface ILogEntry {
    message: string;
    filecat: string;
    filename: string;
    timestamp?: string;
}
export interface IUserIdGenerator {
    (): string;
}
export interface IUrlUtils {
    removeContentTypeFromUrl(url: string): string;
}
export interface IAsyncRequestHandler {
    (req: any, res: Response, next: any): Promise<any>;
}
export interface IAsyncHandlerWrapper {
    (handler: IAsyncRequestHandler): (req: any, res: Response, next: any) => Promise<void>;
}
//# sourceMappingURL=utils.types.d.ts.map