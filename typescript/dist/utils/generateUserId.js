"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Generates a unique user ID with timestamp and random components
 * @returns A unique user ID string in format: user_${timestamp}_${random}
 */
const generateUserId = () => {
    const timestamp = Date.now().toString(36); // base36 = compact timestamp
    const random = Math.random().toString(36).substring(2, 6); // 4-char random
    return `user_${timestamp}_${random}`;
};
module.exports = generateUserId;
//# sourceMappingURL=generateUserId.js.map