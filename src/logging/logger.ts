/**
 * Logging System
 * Centralized logging for the extension
 */

export enum LogLevel {
    DEBUG = 0,
    INFO = 1,
    WARN = 2,
    ERROR = 3
}

class Logger {
    private static level: LogLevel = LogLevel.INFO;
    private static logs: Array<{ level: LogLevel; message: string; timestamp: Date }> = [];

    static setLevel(level: LogLevel): void {
        Logger.level = level;
    }

    static debug(message: string): void {
        if (Logger.level <= LogLevel.DEBUG) {
            Logger.log(LogLevel.DEBUG, `[DEBUG] ${message}`);
        }
    }

    static info(message: string): void {
        if (Logger.level <= LogLevel.INFO) {
            Logger.log(LogLevel.INFO, `[INFO] ${message}`);
        }
    }

    static warn(message: string): void {
        if (Logger.level <= LogLevel.WARN) {
            Logger.log(LogLevel.WARN, `[WARN] ${message}`);
        }
    }

    static error(message: string): void {
        if (Logger.level <= LogLevel.ERROR) {
            Logger.log(LogLevel.ERROR, `[ERROR] ${message}`);
        }
    }

    private static log(level: LogLevel, message: string): void {
        const entry = { level, message, timestamp: new Date() };
        Logger.logs.push(entry);
        console.log(`[${entry.timestamp.toISOString()}] ${message}`);
    }

    static getLogs(): Array<{ level: LogLevel; message: string; timestamp: Date }> {
        return [...Logger.logs];
    }

    static clear(): void {
        Logger.logs = [];
    }
}

export { Logger };