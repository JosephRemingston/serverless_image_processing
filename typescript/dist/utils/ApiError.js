"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class ApiError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
        this.message = message;
        this.stack = new Error().stack || '';
        // Set the prototype explicitly to maintain instanceof checks
        Object.setPrototypeOf(this, ApiError.prototype);
    }
    static badRequest(message) {
        return new ApiError(400, message);
    }
    static unauthorized(message) {
        return new ApiError(401, message);
    }
    static forbidden(message) {
        return new ApiError(403, message);
    }
    static notFound(message) {
        return new ApiError(404, message);
    }
    static internalError(message) {
        return new ApiError(500, message);
    }
}
module.exports = ApiError;
//# sourceMappingURL=ApiError.js.map