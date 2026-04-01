"use strict";
/**
 * Logging System
 * Centralized logging for the extension
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Logger = exports.LogLevel = void 0;
var LogLevel;
(function (LogLevel) {
    LogLevel[LogLevel["DEBUG"] = 0] = "DEBUG";
    LogLevel[LogLevel["INFO"] = 1] = "INFO";
    LogLevel[LogLevel["WARN"] = 2] = "WARN";
    LogLevel[LogLevel["ERROR"] = 3] = "ERROR";
})(LogLevel || (exports.LogLevel = LogLevel = {}));
class Logger {
    static level = LogLevel.INFO;
    static logs = [];
    static setLevel(level) {
        Logger.level = level;
    }
    static debug(message) {
        if (Logger.level <= LogLevel.DEBUG) {
            Logger.log(LogLevel.DEBUG, `[DEBUG] ${message}`);
        }
    }
    static info(message) {
        if (Logger.level <= LogLevel.INFO) {
            Logger.log(LogLevel.INFO, `[INFO] ${message}`);
        }
    }
    static warn(message) {
        if (Logger.level <= LogLevel.WARN) {
            Logger.log(LogLevel.WARN, `[WARN] ${message}`);
        }
    }
    static error(message) {
        if (Logger.level <= LogLevel.ERROR) {
            Logger.log(LogLevel.ERROR, `[ERROR] ${message}`);
        }
    }
    static log(level, message) {
        const entry = { level, message, timestamp: new Date() };
        Logger.logs.push(entry);
        console.log(`[${entry.timestamp.toISOString()}] ${message}`);
    }
    static getLogs() {
        return [...Logger.logs];
    }
    static clear() {
        Logger.logs = [];
    }
}
exports.Logger = Logger;
//# sourceMappingURL=logger.js.map