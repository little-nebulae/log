import type { Log } from "@/types/log";

export abstract class BaseLogger {
  abstract debug<TLog extends Log<"debug">>(
    log: TLog,
    ...rest: unknown[]
  ): void;
  abstract info<TLog extends Log<"info">>(log: TLog, ...rest: unknown[]): void;
  abstract warn<TLog extends Log<"warn">>(log: TLog, ...rest: unknown[]): void;
  abstract error<TLog extends Log<"error">>(
    log: TLog,
    ...rest: unknown[]
  ): void;
  abstract fatal<TLog extends Log<"fatal">>(
    log: TLog,
    ...rest: unknown[]
  ): void;
}
