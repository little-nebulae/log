import type { LOG_LEVEL_ENUM } from "@/constants";
import type { Log } from "@/types/log";

export abstract class BaseLogger {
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
