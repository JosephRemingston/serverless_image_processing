import { Response } from 'express';

// API Response interface
export interface IApiResponse<T = any> {
  statusCode: number;
  message: string;
  data: T;
}

// Error response interface
export interface IErrorResponse {
  statusCode: number;
  message: string;
  cause?: string[];
  error?: any;
  icon?: string;
  problem?: string;
}

// API Error interface
export interface IApiError extends Error {
  statusCode: number;
  message: string;
  stack?: string;
}

// Database connection interface
export interface IConnectionOptions {
  useNewUrlParser?: boolean;
  useUnifiedTopology?: boolean;
  maxPoolSize?: number;
  serverSelectionTimeoutMS?: number;
  socketTimeoutMS?: number;
}

// Log entry interface
export interface ILogEntry {
  message: string;
  filecat: string;
  filename: string;
  timestamp?: string;
}

// User ID generation interface
export interface IUserIdGenerator {
  (): string;
}

// URL utilities interface
export interface IUrlUtils {
  removeContentTypeFromUrl(url: string): string;
}

// Express middleware types
export interface IAsyncRequestHandler {
  (req: any, res: Response, next: any): Promise<any>;
}

export interface IAsyncHandlerWrapper {
  (handler: IAsyncRequestHandler): (req: any, res: Response, next: any) => Promise<void>;
}