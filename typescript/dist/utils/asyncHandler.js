"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const asyncHandler = (requestHandler) => {
    return async (req, res, next) => {
        try {
            await Promise.resolve(requestHandler(req, res, next));
        }
        catch (err) {
            const error = err;
            const errorStack = error.stack ? error.stack.split('\n') : [];
            if (error.statusCode) {
                res.status(error.statusCode).json({
                    message: error.message,
                    cause: errorStack,
                    error: error,
                    icon: 'error',
                });
            }
            else {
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
//# sourceMappingURL=asyncHandler.js.map