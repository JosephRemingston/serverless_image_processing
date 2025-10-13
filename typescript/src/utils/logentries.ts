import * as fs from 'fs';

/**
 * Creates a log entry with IST timestamp
 * @param message - The log message
 * @param filecat - The file category
 * @param filename - The filename to write to
 */
async function makeLog(message: string, filecat: string, filename: string): Promise<void> {
  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000; // IST offset in milliseconds
  const istTime = new Date(now.getTime() + istOffset)
    .toISOString()
    .replace('T', ' ')
    .replace('Z', '');
  
  const line = `${istTime} - ${filecat}: ${message}\n`;

  return new Promise((resolve, reject) => {
    fs.appendFile(filename, line, (err) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
}

/**
 * Synchronous version of makeLog
 * @param message - The log message
 * @param filecat - The file category  
 * @param filename - The filename to write to
 */
function makeLogSync(message: string, filecat: string, filename: string): void {
  const now = new Date();
  const istOffset = 5.5 * 60 * 60 * 1000; // IST offset in milliseconds
  const istTime = new Date(now.getTime() + istOffset)
    .toISOString()
    .replace('T', ' ')
    .replace('Z', '');
  
  const line = `${istTime} - ${filecat}: ${message}\n`;
  
  fs.appendFileSync(filename, line);
}

module.exports = { makeLog, makeLogSync };