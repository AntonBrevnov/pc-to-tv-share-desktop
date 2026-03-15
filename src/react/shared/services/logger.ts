import { LOGGER_ENABLED } from "../lib/env";

type LoggerArgumentsType = string | number | object;

export class Logger {
  private static ENABLED = LOGGER_ENABLED === 'true';

  static log<T extends LoggerArgumentsType>(...args: T[]): void {
    if (this.ENABLED) {
      console.log(args);
    }
  }

  static warn<T extends LoggerArgumentsType>(...args: T[]): void {
    if (this.ENABLED) {
      console.warn(args);
    }
  }

  static error<T extends LoggerArgumentsType>(...args: T[]): void {
    if (this.ENABLED) {
      console.error(args);
    }
  }

  static scope(scope: string) {
    const prefix = `[${scope}]`;

    return {
      log: <T extends LoggerArgumentsType>(...args: T[]) => Logger.log(prefix as T, ...args),
      warn: <T extends LoggerArgumentsType>(...args: T[]) => Logger.warn(prefix as T, ...args),
      error: <T extends LoggerArgumentsType>(...args: T[]) => Logger.error(prefix as T, ...args),
    } as const;
  }
}

export type ScopedLogger = ReturnType<typeof Logger.scope>;

