import type { LOG_LEVEL_ENUM } from "@/constants";
import type { Log } from "@/schemas/log";

export abstract class Logger {
  abstract [LOG_LEVEL_ENUM.INFO]<TLog extends Log>(
    log: TLog,
    ...rest: unknown[]
  ): void;
  abstract [LOG_LEVEL_ENUM.WARN]<TLog extends Log>(
    log: TLog,
    ...rest: unknown[]
  ): void;
  abstract [LOG_LEVEL_ENUM.ERROR]<TLog extends Log>(
    log: TLog,
    ...rest: unknown[]
  ): void;
  abstract [LOG_LEVEL_ENUM.FATAL]<TLog extends Log>(
    log: TLog,
    ...rest: unknown[]
  ): void;
}
