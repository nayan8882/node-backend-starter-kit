import { nodeEnv } from '../config/env.config';

/**
 * Log levels enum
 */
enum LogLevel {
  ERROR = 'ERROR',
  WARN = 'WARN',
  INFO = 'INFO',
  DEBUG = 'DEBUG',
}

/**
 * Logger utility class
 * Provides structured logging with different log levels
 * In production, can be replaced with winston, pino, or other logging libraries
 */
class Logger {
  private formatMessage(level: LogLevel, message: string, ...args: any[]): string {
    const timestamp = new Date().toISOString();
    const formattedArgs = args.length > 0 ? ` ${JSON.stringify(args)}` : '';
    return `[${timestamp}] [${level}] ${message}${formattedArgs}`;
  }

  /**
   * Log error messages
   */
  public error(message: string, ...args: any[]): void {
    console.error(this.formatMessage(LogLevel.ERROR, message, ...args));
  }

  /**
   * Log warning messages
   */
  public warn(message: string, ...args: any[]): void {
    console.warn(this.formatMessage(LogLevel.WARN, message, ...args));
  }

  /**
   * Log info messages
   */
  public info(message: string, ...args: any[]): void {
    console.info(this.formatMessage(LogLevel.INFO, message, ...args));
  }

  /**
   * Log debug messages (only in development)
   */
  public debug(message: string, ...args: any[]): void {
    if (nodeEnv === 'development') {
      console.debug(this.formatMessage(LogLevel.DEBUG, message, ...args));
    }
  }
}

// Export singleton logger instance
export const logger = new Logger();

