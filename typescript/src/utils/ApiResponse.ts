import { Response } from 'express';

class ApiResponse<T = any> {
  public statusCode: number;
  public message: string;
  public data: T;

  constructor(statusCode: number, message: string, data: T) {
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
  }

  static success<T = any>(res: Response, message: string, data: T = {} as T): Response {
    return res.status(200).json(new ApiResponse(200, message, data));
  }

  static error<T = any>(res: Response, statusCode: number, message: string, data: T = {} as T): Response {
    return res
      .status(statusCode)
      .json(new ApiResponse(statusCode, message, data));
  }

  static badRequest<T = any>(res: Response, message: string, data: T = {} as T): Response {
    return res.status(400).json(new ApiResponse(400, message, data));
  }

  static unauthorized(res: Response, message: string): Response {
    return res.status(401).json(new ApiResponse(401, message, ""));
  }

  static forbidden(res: Response, message: string): Response {
    return res.status(403).json(new ApiResponse(403, message, ""));
  }

  static notFound(res: Response, message: string): Response {
    return res.status(404).json(new ApiResponse(404, message, ""));
  }

  static internalError(res: Response, message: string): Response {
    return res.status(500).json(new ApiResponse(500, message, ""));
  }
}

module.exports = ApiResponse;