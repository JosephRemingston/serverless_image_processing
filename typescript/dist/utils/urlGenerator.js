"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Removes Content-Type parameter from a URL
 * @param url - The URL to process
 * @returns The URL without Content-Type parameter
 */
function removeContentTypeFromUrl(url) {
    try {
        const parsedUrl = new URL(url);
        parsedUrl.searchParams.delete('Content-Type');
        return parsedUrl.toString();
    }
    catch (error) {
        console.error('Invalid URL:', error);
        return url;
    }
}
module.exports = removeContentTypeFromUrl;
//# sourceMappingURL=urlGenerator.js.map