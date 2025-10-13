import { Request } from 'express';

// JWT Payload interface
export interface IJWTPayload {
  username: string;
  userId: string;
  iat: number;
  exp?: number;
}

// Extended Request interface with user information
export interface IAuthenticatedRequest extends Request {
  user?: IJWTPayload;
}

// Middleware response types
export interface IMiddlewareError {
  statusCode: number;
  message: string;
}