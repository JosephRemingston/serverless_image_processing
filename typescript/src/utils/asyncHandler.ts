import { Request, Response, NextFunction } from 'express';

type AsyncRequestHandler = (req: Request, res: Response, next: NextFunction) => Promise<any>;

interface ErrorWithStatusCode extends Error {
  statusCode?: number;
}

const asyncHandler = (requestHandler: AsyncRequestHandler) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await Promise.resolve(requestHandler(req, res, next));
    } catch (err: unknown) {
      const error = err as ErrorWithStatusCode;
      const errorStack = error.stack ? error.stack.split('\n') : [];
      
      if (error.statusCode) {
        res.status(error.statusCode).json({
          message: error.message,
          cause: errorStack,
          error: error,
          icon: 'error',
        });
      } else {
        res.status(510).json({
          statusCode: 510,
          message: 'Error in Code Base, Programmer Error',
          problem: error.message,
          error: errorStack,
          icon: 'error',
        });
      }
    }
  };
};

module.exports = asyncHandler;