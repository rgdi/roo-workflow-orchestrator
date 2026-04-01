/**
 * Logging System
 * Centralized logging for the extension
 */
export declare enum LogLevel {
    DEBUG = 0,
    INFO = 1,
    WARN = 2,
    ERROR = 3
}
declare class Logger {
    private static level;
    private static logs;
    static setLevel(level: LogLevel): void;
    static debug(message: string): void;
    static info(message: string): void;
    static warn(message: string): void;
    static error(message: string): void;
    private static log;
    static getLogs(): Array<{
        level: LogLevel;
        message: string;
        timestamp: Date;
    }>;
    static clear(): void;
}
export { Logger };
//# sourceMappingURL=logger.d.ts.map